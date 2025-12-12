import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

/**
 * @blockName OLED Round Rectangle
 * @blockDescription Draws a rounded rectangle on the OLED display.
 *
 * @param {field_number} X - Start X coordinate
 *   @default 0
 *
 * @param {field_number} Y - Start Y coordinate
 *   @default 0
 *
 * @param {field_number} X2 - Width/End X coordinate
 *   @default 0
 *
 * @param {field_number} Y2 - Height/End Y coordinate
 *   @default 0
 *
 * @param {field_number} RADIUS - Corner radius
 *   @default 0
 *
 * @param {field_dropdown} COLOR - Rectangle color
 *   @options ["White", "Black"]
 *   @default "White"
 *
 * @param {field_dropdown} FILLED - Whether to fill the rectangle
 *   @options ["No", "Yes"]
 *   @default "No"
 *
 * @example
 * // Draw rounded rectangle
 * 10 10 50 40 5 1 oledRectR oledDisplay
 */

export const blockType = 'oled_round_rect_function';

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
		{
			name: 'X2',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'Y2',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'RADIUS',
			type: 'field_number',
			value: 0,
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
	helpUrl: '	/help?search=oled%20draw%20rounded%20rectangle%20function',
	inputsInline: false,
	message0:
		'OLED Rounded Rect Xstart:%1 Ystart:%2 Xwidth:%3 Yheight:%4 Radius:%5 Color:%6 Filled: %7 ',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip:
		'	Draw a rounded rectangle on the OLED display with specified start and end positions, radius, color, and fill option.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const number_x = block.getFieldValue('X');
	const number_y = block.getFieldValue('Y');
	const number_x2 = block.getFieldValue('X2');
	const number_y2 = block.getFieldValue('Y2');
	const colour_color = block.getFieldValue('COLOR');
	const colour_filled = block.getFieldValue('FILLED');
	const radius = block.getFieldValue('RADIUS');
	const selectedWord = colour_filled === '0' ? 'oledRectR' : 'oledRectRF';
	const code = `${number_x} ${number_y} ${number_x2} ${number_y2} ${radius} ${colour_color} ${selectedWord} oledDisplay `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
