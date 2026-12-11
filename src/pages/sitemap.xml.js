import { getCollection } from 'astro:content';
import { selectedWorkProjects } from '../data/selected-work';

const toDateString = (date) => {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');

	return `${year}-${month}-${day}`;
};

const maxDate = (dates) =>
	dates.reduce((latest, date) => (!latest || date > latest ? date : latest), undefined);

const escapeXml = (value) =>
	value
		.replaceAll('&', '&amp;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;');

const createUrl = ({ site, path, lastmod, priority }) => {
	const loc = new URL(path, site).toString();

	return [
		'  <url>',
		`    <loc>${escapeXml(loc)}</loc>`,
		lastmod ? `    <lastmod>${toDateString(lastmod)}</lastmod>` : '',
		priority ? `    <priority>${priority}</priority>` : '',
		'  </url>',
	]
		.filter(Boolean)
		.join('\n');
};

export async function GET(context) {
	const posts = (await getCollection('blog')).filter((post) => !post.data.draft);

	const latestPostDate = maxDate(posts.map((post) => post.data.updatedDate ?? post.data.pubDate));
	// The homepage changes with more than blog posts (news, projects), so use the build date.
	const buildDate = new Date();

	const urls = [
		{ path: '/', lastmod: buildDate, priority: '1.0' },
		{ path: '/projects/', priority: '0.8' },
		...selectedWorkProjects.map((project) => ({
			path: `/projects/${project.id}/`,
			priority: '0.7',
		})),
		{ path: '/blog/', lastmod: latestPostDate, priority: '0.8' },
		...posts.map((post) => ({
			path: `/blog/${post.id}/`,
			lastmod: post.data.updatedDate ?? post.data.pubDate,
			priority: '0.7',
		})),
	];

	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls.map((url) => createUrl({ ...url, site: context.site })),
		'</urlset>',
	].join('\n');

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml',
		},
	});
}
