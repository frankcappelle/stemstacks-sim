import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

/**
 * @blockName OLED Set Cursor
 * @blockDescription Sets the text cursor position on the OLED display.
 *
 * @param {field_number} X - X coordinate
 *   @default 0
 *
 * @param {field_number} Y - Y coordinate
 *   @default 0
 *
 * @example
 * // Set cursor to 0, 0
 * 0 0 oledSetCursor
 */

export const blockType = 'oled_setcursor_function';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'X',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'Y',
			type: 'field_number',
			value: 0,
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=oled%20set%20cursor%20function',
	inputsInline: false,
	message0: 'Set Cursor Xpos:%1 Ypos:%2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Set the cursor position on the OLED display at the specified X and Y coordinates.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const number_x = block.getFieldValue('X');
	const number_y = block.getFieldValue('Y');
	const code = `${number_x} ${number_y} oledSetCursor `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
