import { SquarePower } from 'lucide-react';

import {
	blockType as horizontal_slide_blockID,
	blockJsonDefinition as horizontal_slide_blockJsonDefinition,
} from '@/components/react/Blockly/blocks/button/horizontal-slide';
import {
	blockType as slide_switch_blockID,
	blockJsonDefinition as slide_switch_blockJsonDefinition,
} from '@/components/react/Blockly/blocks/button/slide-switch';
import {
	blockType as vertical_slide_blockID,
	blockJsonDefinition as vertical_slide_blockJsonDefinition,
} from '@/components/react/Blockly/blocks/button/vertical-slide';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as push_button_blockID,
	blockJsonDefinition as push_button_blockJsonDefinition,
} from '@/components/react/Blockly/blocks/gadgets/push-button/push-button';
import {
	blockType as tft_button_blockID,
	blockJsonDefinition as tft_button_blockJsonDefinition,
} from '@forth-blockly/blocks/button/tft-button';
import {
	blockType as toggle_button_blockID,
	blockJsonDefinition as toggle_button_blockJsonDefinition,
} from '@forth-blockly/blocks/button/toggle-button';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [
	tft_button_blockJsonDefinition,
	push_button_blockJsonDefinition,
	toggle_button_blockJsonDefinition,
	slide_switch_blockJsonDefinition,
	horizontal_slide_blockJsonDefinition,
	vertical_slide_blockJsonDefinition,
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
		{
			kind: 'block',
			type: tft_button_blockID,
		},
		{
			kind: 'block',
			type: slide_switch_blockID,
		},
		{
			kind: 'block',
			type: horizontal_slide_blockID,
		},
		{
			kind: 'block',
			type: vertical_slide_blockID,
		},
	],
	icon: SquarePower,
	kind: 'category',
	name: 'Switches & Sliders',
	visible: true,
};
