import { Hexagon } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import { blockJsonDefinition, blockType } from '@forth-blockly/blocks/category/block';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [blockJsonDefinition];

export const CATEGORY_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.SETUP.category,
	color: COLOR_MAP.SETUP.block,
	contents: [
		{
			kind: 'block',
			type: blockType,
		},
	],
	icon: Hexagon,
	kind: 'category',
	name: 'Default',
	visible: true,
};
