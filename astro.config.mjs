import fs from 'node:fs';

import markdoc from '@astrojs/markdoc';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';

import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import starlightSidebarTopics from 'starlight-sidebar-topics';

// Load custom grammar
const forthGrammar = JSON.parse(fs.readFileSync('./src/languages/forth.tmLanguage.json', 'utf-8'));
forthGrammar.id = 'forth'; // Ensure ID is present for Shiki

// https://astro.build/config
export default defineConfig({
	base: '/',

	integrations: [
		react(),
		starlight({
			components: {
				Sidebar: './src/components/starlight/Sidebar.astro',
			},
			customCss: ['./src/styles/starlight.css'],
			description: 'StemStacks',
			expressiveCode: {
				langs: [forthGrammar],
			},
			plugins: [
				starlightSidebarTopics([
					{
						icon: 'puzzle',
						items: [{ autogenerate: { collapsed: true, directory: 'blocks' }, label: 'Blocks' }],
						label: 'Blocks',
						link: '/blocks/',
					},
					{
						items: [
							{ label: 'Introduction', link: '/guides/introduction/' },
							{ autogenerate: { directory: 'guides/blocks' }, label: 'Blocks' },
							{ autogenerate: { directory: 'guides/gadgets' }, label: 'Gadgets' },
							{ autogenerate: { directory: 'guides/widgets' }, label: 'Widgets' },
						],
						label: 'Guides',
						link: '/guides/introduction/',
					},
					{
						items: [{ autogenerate: { directory: 'assets' }, label: 'Assets' }],
						label: 'Assets',
						link: '/assets/',
					},
				]),
			],
			title: 'StemStacks',
		}),
		markdoc(),

		mdx(),
	],
	output: 'static',

	vite: {
		plugins: [tailwindcss()],
	},
});
