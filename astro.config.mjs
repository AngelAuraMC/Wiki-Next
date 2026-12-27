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
						{label: 'About AAMC', slug: 'guides/about-aamc'},
						{label: 'About Amethyst', slug: 'guides/about-amethyst'},
						{label: 'A note from crystall1nedev about legality', slug: 'guides/legal-note'},
						{label: 'Feedback and bugs', slug: 'guides/feedback-and-bugs'},
						{label: 'Contribute', slug: 'guides/contribute'},
						{label: 'Landing page', slug: 'guides/landing'}
					],
				}, 
				{
					label: 'Installing Amethyst',
					items: [
						// Each item here is one entry in the navigation menu.
						{label: 'iOS', slug: 'guides/ios'},
						{label: 'Android', slug: 'guides/android'}
					],
				},
				{
					label: 'UI and navigation',
					items: [
						// Each item here is one entry in the navigation menu.
						{label: 'Signing in', slug: 'guides/signing-in'},
						{label: 'Home screen', slug: 'guides/home-screen'},
						{label: 'Customising on-screen buttons', slug: 'guides/customising-on-screen-buttons'},
						{label: 'Creating and managing instances', slug: 'guides/instance'}
					],
				},
				{
					label: 'Modding',
					items: [
						// Each item here is one entry in the navigation menu.
						{label: 'Downloading mods and modpacks', slug: 'guides/modding'},
						{label: 'Mod compatibility', slug: 'guides/mod-compatibility'},
						{label: 'Resource packs and worlds', slug: 'guides/resource-packs-and-worlds'},
						{label: 'Shaders', slug: 'guides/shaders'},
						{label: 'Controllers', slug: 'guides/controllers'},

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
