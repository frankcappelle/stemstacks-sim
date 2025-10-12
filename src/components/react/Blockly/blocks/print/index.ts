import { Monitor } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as print_text_blockID,
	blockJsonDefinition as print_text_blockJsonDefinition,
} from './print-text';
import {
	blockType as text_box_blockID,
	blockJsonDefinition as text_box_blockJsonDefinition,
} from './text-box';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [print_text_blockJsonDefinition, text_box_blockJsonDefinition];

export const PRINT_FRAME_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.PRINT.category,
	color: COLOR_MAP.PRINT.block,
	contents: [
		{
			kind: 'block',
			type: print_text_blockID,
		},
		{
			kind: 'block',
			type: text_box_blockID,
		},
	],
	icon: Monitor,
	kind: 'category',
	name: 'Text',
	visible: true,
};
