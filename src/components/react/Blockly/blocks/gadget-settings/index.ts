import { SquarePower } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as show_gadgets_blockID,
	blockJsonDefinition as show_gadgets_blockJsonDefinition,
} from '@forth-blockly/blocks/gadget-settings/show-gadgets';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [show_gadgets_blockJsonDefinition];

export const SHOW_GADGETS_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.BUTTON.category,
	color: COLOR_MAP.BUTTON.block,
	contents: [
		{
			kind: 'block',
			type: show_gadgets_blockID,
		},
	],
	icon: SquarePower,
	kind: 'category',
	name: 'Show Gadgets',
	visible: false,
};
