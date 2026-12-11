import type { ImageMetadata } from 'astro';
import wirecraftThumb from '../assets/projects/wirecraft.png';
import yonseiThumb from '../assets/projects/yonsei.jpg';
import identityThumb from '../assets/projects/identity.jpg';
import heimerThumb from '../assets/projects/heimer.jpg';

export type ProjectMedia = {
	label: string;
	type: 'image' | 'video';
	src: string;
	poster?: string;
};

export type SelectedWorkProject = {
	id: string;
	index: string;
	category: string;
	meta: string;
	// Shown in the project page's details box.
	where: string;
	when: string;
	title: string;
	description: string;
	image: string;
	thumbnail: ImageMetadata;
	// Listed under Publications instead of Projects; its page is linked from there.
	isPublication?: boolean;
	// Left out of the Projects list for now; its page still exists.
	hidden?: boolean;
	// Supports **bold**; stripped for the page's meta description.
	thesis: string;
	// Supports **bold** for emphasis.
	contributions: string[];
	media: ProjectMedia[];
	links: { label: string; href: string }[];
};

export const WIRECRAFT_GITHUB_URL = 'https://github.com/DORLR/WireCraft';

export const selectedWorkProjects: SelectedWorkProject[] = [
	{
		id: 'wirecraft',
		where: 'University of Toronto',
		when: '2026',
		index: '01',
		category: 'Research',
		meta: 'CoRL 2026 · Spotlight',
		title: 'WireCraft',
		description: 'A CoRL Spotlight benchmark spanning simulation and physical-robot wire manipulation.',
		image: '/images/wirecraft-preview.png',
		thumbnail: wirecraftThumb,
		isPublication: true,
		thesis: 'A CoRL 2026 Spotlight benchmark for training and evaluating robot policies on contact-rich, flexible-wire manipulation in simulation and on physical hardware.',
		contributions: [
			'Built and benchmarked Isaac Lab environments for articulated and deformable wires, using PPO, reward shaping, routing demonstrations, and task-success metrics to train and evaluate manipulation policies.',
			'Built LeRobot-compatible datasets and scalable training and inference pipelines; deployed, fine-tuned, and evaluated π0.5, ACT, and multi-task DiT policies for physical UR5 wire manipulation.',
			'Investigated rare, nondeterministic PhysX failures that appeared millions of RL steps into training by adding joint-state logging and a Three.js replay tool.',
			'Traced sharp angular-velocity spikes to unstable contact configurations, informing contact-mesh changes that made training substantially more stable.',
			'Showed that combining simulated and real demonstrations improved physical-robot performance over training on real demonstrations alone.',
		],
		media: [{ label: 'Overview', type: 'image', src: '/images/wirecraft-preview.png' }],
		links: [
			{ label: 'Read the paper ↗', href: 'https://arxiv.org/abs/2606.18097' },
			{ label: 'GitHub ↗', href: WIRECRAFT_GITHUB_URL },
		],
	},
	{
		id: 'yonsei',
		hidden: true,
		where: 'Yonsei University',
		when: '2026',
		index: '02',
		category: 'Research',
		meta: 'Yonsei University',
		title: 'Real-time diffusion policies',
		description: 'Real-robot data collection, diffusion-policy execution, and post-training from human feedback.',
		image: '/media/projects/yonsei-poster.jpg',
		thumbnail: yonseiThumb,
		thesis: 'A three-month research project at Yonsei University spanning dual-arm data collection, asynchronous diffusion-policy execution, and post-training from robot failures and human interventions.',
		contributions: [
			'Built and operated a dual-arm 14-DoF YAM teleoperation setup, helped develop its control framework, and collected real-robot demonstrations and human interventions for policy post-training.',
			'Implemented real-time chunking for diffusion policies, using diffusion-space interpolation so the robot could execute one action chunk while generating the next.',
			'Enabled asynchronous robot control while maintaining policy performance, avoiding the degradation caused by naively averaging overlapping action chunks.',
			'Implemented and evaluated RL-Token-style offline post-training using failure and intervention data, contributing to top-eight finishes in both tracks of the RSS 2026 Robotics Foundation Models Challenge.',
		],
		media: [
			{ label: 'Robot rollout', type: 'video', src: '/media/projects/yonsei-rollout.mp4', poster: '/media/projects/yonsei-poster.jpg' },
			{ label: 'RTC comparison', type: 'video', src: '/media/projects/rtc-comparison.mp4' },
			{ label: 'Prefetch', type: 'video', src: '/media/projects/prefetch-6.mp4' },
			{ label: 'Trajectories', type: 'image', src: '/media/projects/trajectory-20.jpg' },
		],
		links: [],
	},
	{
		id: 'identity',
		where: 'UofTHacks 13',
		when: 'Jan 2026',
		index: '03',
		category: 'Project',
		meta: 'UofTHacks 13 · 1st Place',
		title: 'Identity Matrix',
		description: 'Persistent AI avatars in a shared game world.',
		image: '/media/projects/identity-matrix.jpg',
		thumbnail: identityThumb,
		thesis: 'A multiplayer world where AI avatars keep acting after their users leave, learning their personalities and memories. Won **1st place overall ($2,000 USD)** and **Best UofT Hack** at UofTHacks 13.',
		contributions: [
			'Built a **real-time multiplayer world** in under 24 hours with a team of four, where avatars become **autonomous agents** when their users log off.',
			'Ran a **server-authoritative simulation** (Node.js, WebSockets, 10 Hz) with deterministic collision, pathfinding, and conflict-free movement.',
			'Designed a **utility-based decision engine** that picks each agent\'s next action from its energy and social needs.',
			'Built a **continual-learning memory loop** so agents talk in their user\'s style, with LLMs limited to dialogue and never touching world state.',
		],
		media: [{ label: 'World', type: 'image', src: '/media/projects/identity-matrix.jpg' }],
		links: [
			{ label: 'Devpost ↗', href: 'https://devpost.com/software/temp-sqyptg' },
			{ label: 'GitHub ↗', href: 'https://github.com/qiuethan/Identity-Matrix' },
		],
	},
	{
		id: 'heimer',
		where: 'AWS × Riot Games Rift Rewind',
		when: 'Nov 2025',
		index: '04',
		category: 'Project',
		meta: 'AWS × Riot Games · 1st Place',
		title: 'Heimer Academy',
		description: 'Personalized coaching for League players.',
		image: '/media/projects/heimer-academy.jpg',
		thumbnail: heimerThumb,
		thesis: 'A League of Legends coaching platform that recommends champions and turns gameplay data into actionable feedback. Won **1st place ($10,000 USD)** at the AWS × Riot Games Rift Rewind global hackathon.',
		contributions: [
			'Compared gameplay patterns across tens of thousands of player profiles.',
			'Analyzed similarities across more than 600 champion abilities.',
			'Built a personalized recommendation and coaching experience.',
		],
		media: [{ label: 'Product', type: 'image', src: '/media/projects/heimer-academy.jpg' }],
		links: [
			{ label: 'Devpost ↗', href: 'https://devpost.com/software/idk-evraiq' },
			{ label: 'GitHub ↗', href: 'https://github.com/qiuethan/Heimer-Academy' },
		],
	},
];

export const listedProjects = selectedWorkProjects.filter((project) => !project.isPublication && !project.hidden);
