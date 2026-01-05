import { COMPARISON_FUNCTION_TOOLBOX } from '@forth-blockly/blocks/comparison';
import { DISPLAY_TOOLBOX } from '@forth-blockly/blocks/display';
import { FILE_OPS_TOOLBOX } from '@forth-blockly/blocks/file-ops';
import { WIDGET_FUNCTION_TOOLBOX } from '@forth-blockly/blocks/function-widgets';
import { CURRENT_GADGET_TOOLBOX } from '@forth-blockly/blocks/gadgets';
import { LOGIC_FUNCTION_TOOLBOX } from '@forth-blockly/blocks/logic';
import { MATH_FUNCTION_TOOLBOX } from '@forth-blockly/blocks/math';
import { STACK_WORDS_TOOLBOX } from '@forth-blockly/blocks/stack';
import { NEW_TASKS_TOOLBOX } from '@forth-blockly/blocks/tasks';
import { NEW_TIMERS_TOOLBOX } from '@forth-blockly/blocks/timers';
import { VARIABLES_TOOLBOX } from '@forth-blockly/blocks/variables';
import { NEW_WORDS_TOOLBOX } from '@forth-blockly/blocks/words';

export const FUNCTION_TOOLBOX: ForthBlockly.BlocklyToolbox = {
	contents: [
		CURRENT_GADGET_TOOLBOX,
		WIDGET_FUNCTION_TOOLBOX,
		NEW_WORDS_TOOLBOX,
		NEW_TASKS_TOOLBOX,
		DISPLAY_TOOLBOX,
		NEW_TIMERS_TOOLBOX,
		VARIABLES_TOOLBOX,
		MATH_FUNCTION_TOOLBOX,
		LOGIC_FUNCTION_TOOLBOX,
		COMPARISON_FUNCTION_TOOLBOX,
		STACK_WORDS_TOOLBOX,
		FILE_OPS_TOOLBOX,
	],
	kind: 'categoryToolbox',
};
