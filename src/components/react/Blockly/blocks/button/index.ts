import { SquarePower } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as push_button_blockID,
	blockJsonDefinition as push_button_blockJsonDefinition,
} from '@forth-blockly/blocks/button/push-button';
import { blockJsonDefinition as tft_button_blockJsonDefinition } from '@forth-blockly/blocks/button/tft-button';
import {
	blockType as toggle_button_blockID,
	blockJsonDefinition as toggle_button_blockJsonDefinition,
} from '@forth-blockly/blocks/button/toggle-button';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [
	tft_button_blockJsonDefinition,
	push_button_blockJsonDefinition,
	toggle_button_blockJsonDefinition,
];

export const BUTTON_FRAME_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.BUTTON.category,
	color: COLOR_MAP.BUTTON.block,
	contents: [
		{
			kind: 'block',
			type: push_button_blockID,
		},
		{
			kind: 'block',
			type: toggle_button_blockID,
		},
	],
	icon: SquarePower,
	kind: 'category',
	name: 'Button',
	visible: true,
};
