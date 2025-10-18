import { Monitor } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as display_ops_blockID,
	blockJsonDefinition as display_ops_blockJsonDefinition,
} from './display-ops';
import {
	blockType as display_text_blockID,
	blockJsonDefinition as display_text_blockJsonDefinition,
} from './display-text';
import {
	blockType as to_LCD_blockID,
	blockJsonDefinition as to_LCD_blockJsonDefinition,
} from './to-lcd';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [
	to_LCD_blockJsonDefinition,
	display_text_blockJsonDefinition,
	display_ops_blockJsonDefinition,
];

export const DISPLAY_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.PRINT.category,
	color: COLOR_MAP.PRINT.block,
	contents: [
		{
			kind: 'block',
			type: display_text_blockID,
		},
		{
			kind: 'block',
			type: to_LCD_blockID,
		},
		{
			kind: 'block',
			type: display_ops_blockID,
		},
	],
	icon: Monitor,
	kind: 'category',
	name: 'LCD Display',
	visible: true,
};
