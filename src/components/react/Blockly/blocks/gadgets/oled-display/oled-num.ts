import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

/**
 * @blockName OLED Print Number
 * @blockDescription Prints a number on the OLED display at the specified position.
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
 * @param {field_dropdown} text_color - Text color
 *   @options ["White", "Black"]
 *   @default "White"
 *
 * @example
 * // Print number at 10, 10 with font size 2 in white
 * 10 10 oledSetCursor 1 OledTextsize 1 oledTextC oledNum oledDisplay
 */

export const blockType = 'oled_number_function';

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
		{
			name: 'text_color',
			options: [
				['White', '1'],
				['Black', '0'],
			],
			type: 'field_dropdown',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=oled%20print%20number%20function',
	inputsInline: false,
	message0: 'OLED Print Number Xpos:%1 Ypos:%2 FontSz: %3 Text Color: %4',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip:
		'	Print a number on the OLED display at the specified position, font size, and text color.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const oled_xpos = block.getFieldValue('x');
	const oled_ypos = block.getFieldValue('y');
	const oled_font = block.getFieldValue('font');
	const oled_color = block.getFieldValue('text_color');
	const code = `${oled_xpos} ${oled_ypos} oledSetCursor ${oled_font} OledTextsize ${oled_color} oledTextC oledNum oledDisplay `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
