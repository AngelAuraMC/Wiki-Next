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
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/AngelAuraMC'}],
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
						{label: 'Signing in', slug: 'guides/signing-in'},
						{label: 'Customizing on-screen controls', slug: 'guides/controls'},
						{label: 'Creating an instance', slug: 'guides/instance'},
						{label: 'Downloading mods', slug: 'guides/downloading-mods'},
						{label: 'Downloading modpacks', slug: 'guides/downloading-modpacks'},
						{label: 'Installing java', slug: 'guides/java'},
						{label: 'Migrating from PojavLauncher', slug: 'guides/pojavlauncher'}
					],
				},
				{
					label: 'Going further',
					items: [
						// Each item here is one entry in the navigation menu.
						{label: 'Optimizing the game', slug: 'guides/optimizing-the-game' },
						{label: 'Problematic mods and common fixes', slug: 'guides/problematic-mods-common-fixes'},
						{label: 'Supported shaders', slug: 'guides/supported-shaders'},
						{label: 'Controler support', slug: 'guides/controller'},
						{label: 'Adding custom java arguments', slug: 'guides/java-arguments'},
						{label: 'Partnerships and promotions', slug: 'guides/partnerships'}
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
