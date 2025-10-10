import { BookOpenText } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import { blockType as get_variables_blockID } from './get-variable';
import { blockType as new_variables_blockID } from './new-variables';
import { blockType as set_variables_blockID } from './set-variable';
import { blockType as set_variables_to_blockID } from './set-variable-to';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [];

export const VARIABLES_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.WORDS.category,
	color: COLOR_MAP.WORDS.block,
	contents: [
		{
			kind: 'block',
			type: new_variables_blockID,
		},
		{
			kind: 'block',
			type: get_variables_blockID,
		},
		{
			kind: 'block',
			type: set_variables_blockID,
		},
		{
			kind: 'block',
			type: set_variables_to_blockID,
		},
	],
	icon: BookOpenText,
	kind: 'category',
	name: 'Variables',
	visible: true,
};
