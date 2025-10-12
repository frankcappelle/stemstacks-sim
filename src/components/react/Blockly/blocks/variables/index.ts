import { Variable } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import { blockType as get_string_variable_blockID } from './get-string-variable';
import { blockType as get_variables_blockID } from './get-variable';
import { blockType as my_string_blockID } from './my-string';
import { blockType as new_string_variables_blockID } from './new-string-variables';
import { blockType as new_variables_blockID } from './new-variables';
import { blockType as set_variables_blockID } from './set-variable';
import { blockType as set_variables_to_blockID } from './set-variable-to';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [];

export const VARIABLES_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.VARIABLE.category,
	color: COLOR_MAP.VARIABLE.block,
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
		{
			kind: 'block',
			type: new_string_variables_blockID,
		},
		{
			kind: 'block',
			type: my_string_blockID,
		},
		{
			kind: 'block',
			type: get_string_variable_blockID,
		},
	],
	icon: Variable,
	kind: 'category',
	name: 'String &\n Number\n Variables',
	visible: true,
};
