import { Monitor } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as print_text_blockID,
	blockJsonDefinition as print_text_blockJsonDefinition,
} from './print-text';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [print_text_blockJsonDefinition];

export const PRINT_FRAME_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.PRINT.category,
	color: COLOR_MAP.PRINT.block,
	contents: [
		{
			kind: 'block',
			type: print_text_blockID,
		},
	],
	icon: Monitor,
	kind: 'category',
	name: 'Text',
	visible: true,
};
