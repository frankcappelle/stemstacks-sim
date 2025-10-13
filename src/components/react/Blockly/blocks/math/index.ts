import { Calculator } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import { MATH_FP_FUNCTION_TOOLBOX } from './math-fp';
import { MATH_INT_FUNCTION_TOOLBOX } from './math-int';

export const MATH_FUNCTION_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.MATH.category,
	color: COLOR_MAP.MATH.block,
	contents: [MATH_INT_FUNCTION_TOOLBOX, MATH_FP_FUNCTION_TOOLBOX],
	icon: Calculator,
	kind: 'category',
	name: 'Fixed & FP\nMath',
	visible: true,
};
