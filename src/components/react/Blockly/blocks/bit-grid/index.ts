import { SquarePower } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as bit_grid_blockID,
	blockJsonDefinition as bit_grid_blockJsonDefinition,
} from './bit-grid';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [bit_grid_blockJsonDefinition];

export const BIT_GRID_FUNCTION_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.BUTTON.category,
	color: COLOR_MAP.BUTTON.block,
	contents: [
		{
			kind: 'block',
			type: bit_grid_blockID,
		},
	],
	icon: SquarePower,
	kind: 'category',
	name: 'Bit-Grid',
	visible: true,
};
