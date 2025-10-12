// Define types for better type safety
export type BlocklyCategory =
	| 'SETUP'
	| 'MATH'
	| 'GADGET'
	| 'BUTTON'
	| 'METER'
	| 'WIDGET'
	| 'WORDS'
	| 'PRINT'
	| 'COMPARISON'
	| 'LOOPS'
	| 'LOGIC'
	| 'VARIABLE';

// Interface for color mapping
export interface ColorPalette {
	block: string;
	category: string;
}

// Type for the complete color map
export type BlocklyColorMap = {
	readonly [key in BlocklyCategory]: ColorPalette;
};

// The actual color mapping with proper typing
export const COLOR_MAP: BlocklyColorMap = {
	BUTTON: {
		block: '#0E4D08',
		category: 'green',
	},
	COMPARISON: {
		block: '#e8af00',
		category: 'yellow',
	},
	GADGET: {
		block: '#e69138',
		category: 'amber',
	},
	LOGIC: {
		block: '#e8af00',
		category: 'yellow',
	},
	LOOPS: {
		block: '#e8af00',
		category: 'yellow',
	},
	MATH: {
		block: '#e6194b',
		category: 'red',
	},
	METER: {
		block: '#080E4D',
		category: 'blue',
	},
	PRINT: {
		block: '#080E4D',
		category: 'blue',
	},
	SETUP: {
		block: '#3d85c6',
		category: 'blue',
	},
	VARIABLE: {
		block: '#FFA500',
		category: 'orange',
	},
	WIDGET: {
		block: '#e8af00',
		category: 'yellow',
	},
	WORDS: {
		block: '#080E4D',
		category: 'blue',
	},
};

// Helper functions to easily access colors
export const getBlockColor = (category: BlocklyCategory): string => COLOR_MAP[category].block;
export const getCategoryColor = (category: BlocklyCategory): string => COLOR_MAP[category].category;
