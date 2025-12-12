import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName To LCD
 * @blockDescription Configures text display settings for LCD output including position, alignment, font style, and colors.
 *
 * @param {field_number} xpos - X position for the text
 *   @range 0-300
 *   @default 20
 *
 * @param {field_number} ypos - Y position for the text
 *   @range 0-300
 *   @default 20
 *
 * @param {field_dropdown} align - Text alignment relative to position
 *   @options ["Bottom Left", "Bottom Center", "Bottom Right", "Top Left", "Top Center", "Top Right"]
 *   @default "Bottom Left"
 *
 * @param {field_dropdown} fstyle - Font size/style
 *   @options ["6", "9", "12", "14", "16", "20", "24", "30", "60", "100"]
 *   @default "6"
 *
 * @param {field_colour} fontcolour - Color of the text (hex format)
 *   @default #ff0000
 *
 * @param {field_colour} bgcolour - Background color (hex format)
 *   @default #000000
 *
 * @example
 * // Display text at position (20, 20) with roboto6 font
 * roboto6 20 20 $ff0000 $000000 BL_DATUM displayText
 */

export const blockType = 'to_lcd';

export const blockJsonDefinition = {
	args0: [
		{
			max: 300,
			min: 0,
			name: 'xpos',
			type: 'field_number',
			value: 20,
		},
		{
			max: 300,
			min: 0,
			name: 'ypos',
			type: 'field_number',
			value: 20,
		},
		{
			name: 'align',
			options: [
				['Bottom Left', 'BL_DATUM'],
				['Bottom Center', 'BC_DATUM'],
				['Bottom Right', 'BR_DATUM'],
				['Top Left', 'TL_DATUM'],
				['Top Center', 'TC_DATUM'],
				['Top Right', 'TR_DATUM'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'font_parameters',
			type: 'input_dummy',
		},
		{
			name: 'fstyle',
			options: [
				['6', 'roboto6'],
				['9', 'roboto9'],
				['12', 'roboto12'],
				['14', 'roboto14'],
				['16', 'roboto16'],
				['20', 'roboto20'],
				['24', 'roboto24'],
				['30', 'roboto30'],
				['60', 'roboto60'],
				['100', 'roboto100'],
			],
			type: 'field_dropdown',
		},
		{
			colour: '#ff0000',
			name: 'fontcolour',
			type: 'field_colour',
		},
		{
			colour: '#000000',
			name: 'bgcolour',
			type: 'field_colour',
		},
	],
	colour: COLOR_MAP.PRINT.block,
	helpUrl: '',
	message0: ' Location:  X: %1  Y: %2 Align: %3 %4 Font Style: %5  Font Color: %6 BG Color: %7 ',
	nextStatement: ['dictionary', 'setup', 'any'],
	previousStatement: ['dictionary', 'setup', 'any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const number_xpos = block.getFieldValue('xpos');
	const number_ypos = block.getFieldValue('ypos');
	const dropdown_align = block.getFieldValue('align');
	const number_fstyle = block.getFieldValue('fstyle');
	const font_colour = block.getFieldValue('fontcolour');
	const bg_colour = block.getFieldValue('bgcolour');

	var code = `${number_fstyle} ${number_xpos} ${number_ypos} ${font_colour.replace('#', '$')} ${bg_colour.replace('#', '$')}   ${dropdown_align} displayText\r`;
	return code;
};

canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_printtext = block.getFieldValue('printtext');
	const number_xpos = block.getFieldValue('xpos');
	const number_ypos = block.getFieldValue('ypos');
	const dropdown_align = block.getFieldValue('align');
	const number_fsize = block.getFieldValue('fsize');
	const bg_colour = block.getFieldValue('bgcolour');

	// Generate properly formatted individual JSON command strings
	let code = '';

	// Set text style
	code += `{"command":"setFillStyle","args":["${bg_colour}"]}`;
	code += ',';

	// Set font
	code += `{"command":"setFont","args":["${number_fsize}px Arial"]}`;
	code += ',';

	// Center text horizontally
	code += `{"command":"setTextAlign","args":["${dropdown_align}"]}`;
	code += ',';

	// Draw filled text
	code += `{"command":"fillText","args":["${text_printtext}",${number_xpos}, ${number_ypos}]}`;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
