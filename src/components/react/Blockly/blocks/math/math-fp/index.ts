import { Calculator } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as fp_math_comp_BlockID,
	blockJsonDefinition as fp_math_comp_blockJsonDefinition,
} from './math-fp-compare';
import {
	blockType as fp_math_words_BlockID,
	blockJsonDefinition as fp_math_words_blockJsonDefinition,
} from './math-fp-words';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [fp_math_words_blockJsonDefinition, fp_math_comp_blockJsonDefinition];

export const MATH_FP_FUNCTION_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.MATH.category,
	color: COLOR_MAP.MATH.block,
	contents: [
		{
			kind: 'block',
			type: fp_math_words_BlockID,
		},
		{
			kind: 'block',
			type: fp_math_comp_BlockID,
		},
	],
	icon: Calculator,
	kind: 'category',
	name: 'Floating Point',
	visible: true,
};
