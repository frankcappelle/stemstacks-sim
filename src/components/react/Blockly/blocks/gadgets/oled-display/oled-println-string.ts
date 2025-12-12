import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

/**
 * @blockName OLED Print Line
 * @blockDescription Prints a string followed by a newline character on the OLED display.
 *
 * @param {field_number} x - X coordinate
 *   @default 0
 *
 * @param {field_number} y - Y coordinate
 *   @default 0
 *
 * @param {field_dropdown} font - Font size
 *   @options ["1", "2", "3", "4", "5"]
 *   @default "1"
 *
 * @example
 * // Print line at 0, 0 with font 1
 * 0 0 oledSetCursor 0 OledTextsize 1 oledTextC oledPrintLn oledDisplay
 */

export const blockType = 'oled_println_string_function';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'x',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'y',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'font',
			options: [
				['1', '0'],
				['2', '1'],
				['3', '2'],
				['4', '3'],
				['5', '4'],
			],
			type: 'field_dropdown',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=oled%20println%20string%20function',
	inputsInline: false,
	message0: 'PrintLine String: Xpos:  %1 Ypos:  %2  FontSz:%3',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip:
		'	Print a string on the OLED display at the specified position and font size, followed by a newline.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const oled_xpos = block.getFieldValue('x');
	const oled_ypos = block.getFieldValue('y');
	const oled_font = block.getFieldValue('font');
	const oled_color = '1';
	const code = `${oled_xpos} ${oled_ypos} oledSetCursor ${oled_font} OledTextsize ${oled_color} oledTextC oledPrintLn oledDisplay `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
