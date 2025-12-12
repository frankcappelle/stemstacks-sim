import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

/**
 * @blockName OLED Set Pixel
 * @blockDescription Sets a single pixel on the OLED display at the specified coordinates.
 *
 * @param {field_number} X - X coordinate
 *   @default 0
 *
 * @param {field_number} Y - Y coordinate
 *   @default 0
 *
 * @param {field_dropdown} COLOR - Pixel color
 *   @options ["White", "Black"]
 *   @default "White"
 *
 * @example
 * // Set white pixel at 50, 50
 * 50 50 1 OledPixel oledDisplay
 */

export const blockType = 'oled_OledPixel_function';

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
			name: 'COLOR',
			options: [
				['White', '1'],
				['Black', '0'],
			],
			type: 'field_dropdown',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=oled%20set%20pixel%20function',
	inputsInline: false,
	message0: 'Set Pixel Xpos:%1 Ypos:%2 Color:%3',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Set a pixel on the OLED display at the specified position and color.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const number_x = block.getFieldValue('X');
	const number_y = block.getFieldValue('Y');
	const _color = block.getFieldValue('COLOR');
	const code = `${number_x} ${number_y} ${_color} OledPixel oledDisplay `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
