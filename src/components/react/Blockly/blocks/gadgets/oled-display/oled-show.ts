import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

/**
 * @blockName OLED Update Display
 * @blockDescription Updates the OLED display to show changes.
 *
 * @example
 * // Update display
 * oledDisplay
 */

export const blockType = 'oled_show_function';

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=oled%20update%20display%20function',
	inputsInline: false,
	message0: 'OLED Update Display',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Update the OLED display to reflect any changes made to its buffer.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (_block: Block, _generator: CodeGenerator) => {
	const code = ` oledDisplay `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
