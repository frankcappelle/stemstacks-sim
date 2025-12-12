import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName OLED Clear Screen
 * @blockDescription Clears the OLED display screen.
 *
 * @example
 * // Clear the OLED display
 * oledCls oledDisplay
 */

export const blockType = 'oled_cls_function';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=oled%20clear%20screen%20function',
	inputsInline: false,
	message0: 'OLED-ClearScreen',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Clear the OLED display screen.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (_block: Block, _generator: CodeGenerator) => {
	const code = `oledCls oledDisplay `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
