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

// https://astro.build/config
export default defineConfig({
	base: '/',

	integrations: [
		react(),
		starlight({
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
						icon: 'open-book',
						items: [{ autogenerate: { directory: 'guides' }, label: 'Guides' }],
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
