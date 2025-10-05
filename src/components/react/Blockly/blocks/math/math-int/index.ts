import { Calculator } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as create_variables_BlockID,
	blockJsonDefinition as create_variables_blockJsonDefinition,
} from './create-variables';
import {
	blockType as get_variable_BlockID,
	blockJsonDefinition as get_variable_blockJsonDefinition,
} from './get-variable';
import {
	blockType as math_comp_BlockID,
	blockJsonDefinition as math_comp_blockJsonDefinition,
} from './math-compare';
import {
	blockType as math_words_BlockID,
	blockJsonDefinition as math_words_blockJsonDefinition,
} from './math-functions';
import {
	blockType as get_number_BlockID,
	blockJsonDefinition as get_number_blockJsonDefinition,
} from './math-number';
import {
	blockType as set_min_max_BlockID,
	blockJsonDefinition as set_min_max_blockJsonDefinition,
} from './setminmax';
import {
	blockType as to_variable_BlockID,
	blockJsonDefinition as to_variable_blockJsonDefinition,
} from './to-variable';

export const categoryBlocks = [
	math_words_blockJsonDefinition,
	math_comp_blockJsonDefinition,
	get_number_blockJsonDefinition,
	set_min_max_blockJsonDefinition,
	create_variables_blockJsonDefinition,
	get_variable_blockJsonDefinition,
	to_variable_blockJsonDefinition,
];

export const MATH_INT_FUNCTION_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.MATH.category,
	color: COLOR_MAP.MATH.block,
	contents: [
		{
			kind: 'block',
			type: math_words_BlockID,
		},
		{
			kind: 'block',
			type: math_comp_BlockID,
		},
		{
			kind: 'block',
			type: get_number_BlockID,
		},
		{
			kind: 'block',
			type: set_min_max_BlockID,
		},
		{
			kind: 'block',
			type: create_variables_BlockID,
		},
		{
			kind: 'block',
			type: get_variable_BlockID,
		},
		{
			kind: 'block',
			type: to_variable_BlockID,
		},
	],
	icon: Calculator,
	kind: 'category',
	name: 'Integer',
	visible: true,
};
