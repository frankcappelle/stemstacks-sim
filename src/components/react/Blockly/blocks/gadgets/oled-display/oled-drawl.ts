import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

/**
 * @blockName OLED Draw Line
 * @blockDescription Draws a line on the OLED display between two points.
 *
 * @param {field_number} X1 - Start X coordinate
 *   @default 0
 *
 * @param {field_number} Y1 - Start Y coordinate
 *   @default 0
 *
 * @param {field_number} X2 - End X coordinate
 *   @default 0
 *
 * @param {field_number} Y2 - End Y coordinate
 *   @default 0
 *
 * @param {field_dropdown} color - Line color
 *   @options ["White", "Black"]
 *   @default "White"
 *
 * @example
 * // Draw white line from 0,0 to 10,10
 * 0 0 10 10 1 OledDrawL oledDisplay
 */

export const blockType = 'oled_drawl_function';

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
			name: 'XDIA',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'YDIA',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'color',
			options: [
				['White', '1'],
				['Black', '0'],
			],
			type: 'field_dropdown',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=oled%20draw%20line%20function',
	inputsInline: false,
	message0: 'OLED-Draw Line: X1: %1 Y1: %2 X2: %3 Y2: %4 Color: %5',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Draw a line on the OLED display with specified start and end positions and color.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const number_x1 = block.getFieldValue('X1');
	const number_y1 = block.getFieldValue('Y1');
	const number_x2 = block.getFieldValue('X2');
	const number_y2 = block.getFieldValue('Y2');
	const colour_color = block.getFieldValue('COLOR');
	const code = `${number_x1} ${number_y1} ${number_x2} ${number_y2} ${colour_color} OledDrawL oledDisplay `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
