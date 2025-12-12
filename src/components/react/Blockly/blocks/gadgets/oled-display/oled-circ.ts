import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName OLED Circle
 * @blockDescription Draws a circle on the OLED display with specified position, diameter, color, and fill option.
 *
 * @param {field_number} XPOS - X coordinate of the center
 *   @default 0
 *
 * @param {field_number} YPOS - Y coordinate of the center
 *   @default 0
 *
 * @param {field_number} DIA - Diameter of the circle
 *   @default 0
 *
 * @param {field_dropdown} COLOR - Circle color
 *   @options ["White", "Black"]
 *   @default "White"
 *
 * @param {field_dropdown} FILLED - Whether to fill the circle
 *   @options ["No", "Yes"]
 *   @default "No"
 *
 * @example
 * // Draw unfilled white circle at 64, 32 with diameter 10
 * 64 32 10 1 oledCirc oledDisplay
 */

export const blockType = 'oled_circ_function';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'XPOS',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'YPOS',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'DIA',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'NAME1',
			type: 'input_dummy',
		},
		{
			name: 'COLOR',
			options: [
				['White', '1'],
				['Black', '0'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'FILLED',
			options: [
				['No', '0'],
				['Yes', '1'],
			],
			type: 'field_dropdown',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=oled%20circle%20function',
	inputsInline: false,
	message0: 'OLED-Circle Xpos: %1 Ypos: %2 Dia: %3 %4 Color: %5 Filled: %6',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip:
		'	Draw a circle on the OLED display with specified position, diameter, color, and fill option.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const number_xpos = block.getFieldValue('XPOS');
	const number_ypos = block.getFieldValue('YPOS');
	const number_dia = block.getFieldValue('DIA');
	const colour_color = block.getFieldValue('COLOR');
	const filled_filled = block.getFieldValue('FILLED');
	const selectedWord = filled_filled === '0' ? 'oledCirc' : 'oledCircF';
	const code = `${number_xpos} ${number_ypos} ${number_dia} ${colour_color} ${selectedWord} oledDisplay `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
