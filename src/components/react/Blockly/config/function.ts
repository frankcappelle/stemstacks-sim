import { Theme, Themes } from 'blockly';

import { FUNCTION_TOOLBOX } from '@forth-blockly/toolbox/function';

export const gridOptions = {
	colour: 'var(--accent-foreground)',
	length: 0.6,
	snap: true,
	spacing: 25,
};

export const darkTheme = Theme.defineTheme('DARK', {
	base: Themes.Classic,
	blockStyles: {
		colour_blocks: {
			colourPrimary: '#a5745b',
			colourSecondary: '#dbc7bd',
			colourTertiary: '#845d49',
		},
		hat_blocks: {
			colourPrimary: '#a55b99',
			colourSecondary: '#dbbdd6',
			colourTertiary: '#84497a',
			hat: 'cap',
		},
		list_blocks: {
			colourPrimary: '#745ba5',
			colourSecondary: '#c7bddb',
			colourTertiary: '#5d4984',
		},
		logic_blocks: {
			colourPrimary: '#5b80a5',
			colourSecondary: '#bdccdb',
			colourTertiary: '#496684',
		},
		loop_blocks: {
			colourPrimary: '#5ba55b',
			colourSecondary: '#bddbbd',
			colourTertiary: '#498449',
		},
		math_blocks: {
			colourPrimary: '#5b67a5',
			colourSecondary: '#bdc2db',
			colourTertiary: '#495284',
		},
		procedure_blocks: {
			colourPrimary: '#995ba5',
			colourSecondary: '#d6bddb',
			colourTertiary: '#7a4984',
		},
		text_blocks: {
			colourPrimary: '#5ba58c',
			colourSecondary: '#bddbd1',
			colourTertiary: '#498470',
		},
		variable_blocks: {
			colourPrimary: '#a55b99',
			colourSecondary: '#dbbdd6',
			colourTertiary: '#84497a',
		},
		variable_dynamic_blocks: {
			colourPrimary: '#a55b99',
			colourSecondary: '#dbbdd6',
			colourTertiary: '#84497a',
		},
	},
	categoryStyles: {
		colour_category: {
			colour: '#a5745b',
		},
		list_category: {
			colour: '#745ba5',
		},
		logic_category: {
			colour: '#5b80a5',
		},
		loop_category: {
			colour: '#5ba55b',
		},
		math_category: {
			colour: '#5b67a5',
		},
		procedure_category: {
			colour: '#995ba5',
		},
		text_category: {
			colour: '#5ba58c',
		},
		variable_category: {
			colour: '#a55b99',
		},
		variable_dynamic_category: {
			colour: '#a55b99',
		},
	},
	componentStyles: {
		workspaceBackgroundColour: 'var(--background)',
	},
	fontStyle: {},

	name: 'DARK',
	startHats: true,
});

export const WORKSPACE_CONFIG = {
	collapse: true,
	comments: true,
	css: true,
	disable: true,
	grid: gridOptions,
	horizontalLayout: false,
	insertionMarkerOpacity: 0.3,
	maxBlocks: Infinity,
	maxInstances: {
		function_setup: 1,
		new_words_function_setup: 1,
	},
	maxTrashcanContents: 20,
	media: '/media/',
	move: {
		drag: true,
		scrollbars: { horizontal: true, vertical: true },
		wheel: true,
	},
	oneBasedIndex: false,
	readOnly: false,
	renderer: 'geras',
	rtl: false,
	scrollbars: { horizontal: true, vertical: true },
	sounds: true,
	theme: darkTheme,
	toolbox: FUNCTION_TOOLBOX,
	toolboxRefreshEnabled: false,
	trashcan: true,
	zoom: {
		controls: true,
		maxScale: 3,
		minScale: 0.3,
		pinch: true,
		scaleSpeed: 1.2,
		startScale: 0.9,
		wheel: true,
	},
};

export const getWorkspaceConfig = () => {
	return {
		...WORKSPACE_CONFIG,
	};
};
