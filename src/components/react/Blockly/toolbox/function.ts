import { COMPARISON_FUNCTION_TOOLBOX } from '@forth-blockly/blocks/comparison';
import { WIDGET_FUNCTION_TOOLBOX } from '@forth-blockly/blocks/function-widgets';
import { CURRENT_GADGET_TOOLBOX } from '@forth-blockly/blocks/gadgets';
import { MATH_FUNCTION_TOOLBOX } from '@forth-blockly/blocks/math';
import { STACK_WORDS_TOOLBOX } from '@forth-blockly/blocks/stack';
import { NEW_TASKS_TOOLBOX } from '@forth-blockly/blocks/tasks';
import { NEW_WORDS_TOOLBOX } from '@forth-blockly/blocks/words';
import { FILE_OPS_TOOLBOX } from '@forth-blockly/blocks/file-ops';

export const FUNCTION_TOOLBOX: ForthBlockly.BlocklyToolbox = {
	contents: [
		CURRENT_GADGET_TOOLBOX,
		WIDGET_FUNCTION_TOOLBOX,
		NEW_WORDS_TOOLBOX,
		MATH_FUNCTION_TOOLBOX,
		COMPARISON_FUNCTION_TOOLBOX,
		STACK_WORDS_TOOLBOX,
		FILE_OPS_TOOLBOX,
	],
	kind: 'categoryToolbox',
};
