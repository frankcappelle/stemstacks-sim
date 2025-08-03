import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
export const prerender = true;
// https://astro.build/config
export default defineConfig({
	base: '/',
	integrations: [react()],
	vite: {
		plugins: [tailwindcss()],
	}, // Set this to the subdirectory
});
