import { collection, config, fields } from '@keystatic/core';

export default config({
	collections: {
		guides: collection({
			format: { contentField: 'content' },
			label: 'Guides',
			path: 'src/content/docs/guides/*',
			schema: {
				content: fields.mdx({ label: 'Content' }),
				title: fields.slug({ name: { label: 'Title' } }),
			},
			slugField: 'title',
		}),
	},
	storage: {
		kind: 'local',
	},
});
