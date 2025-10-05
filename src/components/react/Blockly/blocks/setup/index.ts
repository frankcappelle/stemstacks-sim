import { Container } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import { blockType as frameSetupBlockID } from './frame-setup';

export const CONTEXT_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.SETUP.category,
	color: COLOR_MAP.SETUP.block,
	contents: [
		{
			kind: 'block',
			type: 'frame_setup',
		},
		{
			kind: 'block',
			type: 'function_setup',
		},
		{
			kind: 'block',
			type: 'new_words_function_setup',
		},
	],
	icon: Container,
	kind: 'category',
	name: 'Context',
	visible: false,
};

// Export all the blocks and types for other functions to use
export { frameSetupBlockID as FRAME_BLOCK_ID };

export { PORT_NAMES } from './_images';
export { ALL_PORTS, blockType as FRAME_SETUP_TYPE } from './frame-setup';
export { blockType as FUNCTION_SETUP_TYPE } from './function-setup';
export { blockType as NEW_WORDS_FUNCTION_SETUP_TYPE } from './new-words-function-setup';
