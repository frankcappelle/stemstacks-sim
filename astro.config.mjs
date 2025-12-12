import cloudflare from '@astrojs/cloudflare';
import markdoc from '@astrojs/markdoc';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';

import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import starlightSidebarTopics from 'starlight-sidebar-topics';

// https://astro.build/config
export default defineConfig({
	adapter: cloudflare({
		imageService: 'cloudflare',
	}),
	base: '/',

	integrations: [
		react(),
		starlight({
			customCss: ['./src/styles/starlight.css'],
			description: 'StemStacks',
			plugins: [
				starlightSidebarTopics([
					{
						icon: 'puzzle',
						items: [{ autogenerate: { collapsed: true, directory: 'blocks' }, label: 'Blocks' }],
						label: 'Blocks',
						link: '/blocks/',
					},
					{
						icon: 'open-book',
						items: [{ autogenerate: { directory: 'guides' }, label: 'Guides' }],
						label: 'Guides',
						link: '/guides/',
					},
				]),
			],
			title: 'StemStacks',
		}),
		markdoc(),
		keystatic({
			configPath: './keystatic.config.ts',
		}),
		mdx(),
	],

	vite: {
		plugins: [tailwindcss()],
	},
});
