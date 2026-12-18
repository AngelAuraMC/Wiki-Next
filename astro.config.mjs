// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	devToolbar: {
		enabled: false,
	},
	integrations: [
		starlight({
			title: 'AngelAuraMC Wiki',
			logo: {
				src: './src/assets/AAMC.png'
			},
			customCss: ['./src/styles/custom.css'],
			components: {
				Footer: './src/components/Footer.astro',
				SocialIcons: './src/components/HeaderLinks.astro',
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/AngelAuraMC' },
				{ icon: 'discord', label: 'Discord', href: 'https://discord.angelauramc.dev' },
				{ icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@AngelAuraMC' },
				{ icon: 'blueSky', label: 'Bluesky', href: 'https://bsky.app/profile/angelauramc.dev' },
			],
			sidebar: [
				{
					label: 'Overview',
					items: [
						// Each item here is one entry in the navigation menu.
						{label: 'About Amethyst', slug: 'guides/about-amethyst'},
						{label: 'A note from crystall1nedev about legality', slug: 'guides/legal-note'},
						{label: 'Feedback and bugs', slug: 'guides/feedback-and-bugs'},
						{label: 'Contribute', slug: 'guides/contribute'}
					],
				}, 
				{
					label: 'Getting started',
					items: [
						// Each item here is one entry in the navigation menu.
						{label: 'Landing page', slug: 'guides/landing'},
						{label: 'Installing Amethyst', slug: 'guides/installing'},
						{label: 'Migrating from PojavLauncher', slug: 'guides/pojavlauncher'}
					],
				},
				{
					label: 'FAQ',
					items: [
						// Each item here is one entry in the navigation menu.
						{label: 'issue1', slug: 'guides/faq/issue1'}
					],
				},
			],
		}),
	],
});
