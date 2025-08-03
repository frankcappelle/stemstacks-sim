import { BUTTON_FRAME_TOOLBOX } from '@forth-blockly/blocks/button';
import { SHOW_GADGETS_TOOLBOX } from '@forth-blockly/blocks/gadget-settings';
import { METER_TOOLBOX } from '@forth-blockly/blocks/meters';
import { PRINT_FRAME_TOOLBOX } from '@forth-blockly/blocks/print';
import { CONTEXT_TOOLBOX } from '@forth-blockly/blocks/setup';

export const FRAME_TOOLBOX: ForthBlockly.BlocklyToolbox = {
	contents: [
		CONTEXT_TOOLBOX,
		METER_TOOLBOX,
		BUTTON_FRAME_TOOLBOX,
		PRINT_FRAME_TOOLBOX,
		SHOW_GADGETS_TOOLBOX,
	],
	kind: 'categoryToolbox',
};
