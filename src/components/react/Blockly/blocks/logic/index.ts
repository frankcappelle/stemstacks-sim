import { Puzzle } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as logic_BlockID,
	blockJsonDefinition as logic_BlockJsonDefinition,
} from './logic';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [logic_BlockJsonDefinition];

export const LOGIC_FUNCTION_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.LOGIC.category,
	color: COLOR_MAP.LOGIC.block,
	contents: [
		{
			kind: 'block',
			type: logic_BlockID,
		},
	],
	icon: Puzzle,
	kind: 'category',
	name: 'Logic',
	visible: true,
};
