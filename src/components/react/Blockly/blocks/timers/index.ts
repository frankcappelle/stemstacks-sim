import { Timer } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as print_text_blockID,
	blockJsonDefinition as print_text_blockJsonDefinition,
} from '../print/print-text';
import {
	blockType as text_box_blockID,
	blockJsonDefinition as text_box_blockJsonDefinition,
} from '../print/text-box';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [print_text_blockJsonDefinition, text_box_blockJsonDefinition];

export const NEW_TIMERS_TOOLBOX: ForthBlockly.ToolboxCategory = {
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
	icon: Timer,
	kind: 'category',
	name: 'Time&\nTimers',
	visible: true,
};
