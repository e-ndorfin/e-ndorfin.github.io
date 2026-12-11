// Newest first. `date` is shown as written.
// If `link` is set, the first occurrence of `link.text` inside `text` becomes the link.
export type NewsItem = {
	date: string;
	text: string;
	link?: { text: string; href: string };
};

export const news: NewsItem[] = [
	{
		// TODO: confirm month of the CoRL acceptance.
		date: 'Sep 2026',
		text: 'WireCraft accepted to CoRL 2026 as a Spotlight.',
		link: { text: 'WireCraft', href: 'https://arxiv.org/abs/2606.18097' },
	},
	{
		// TODO: confirm month.
		date: 'Jul 2026',
		text: 'Top-eight finishes in both tracks of the RSS 2026 Robotics Foundation Models Challenge.',
		link: { text: 'RSS 2026 Robotics Foundation Models Challenge', href: 'https://posttraining-for-robotics.github.io/' },
	},
	{
		date: 'Jun 2026',
		text: 'WireCraft released on arXiv.',
		link: { text: 'WireCraft', href: 'https://arxiv.org/abs/2606.18097' },
	},
];
