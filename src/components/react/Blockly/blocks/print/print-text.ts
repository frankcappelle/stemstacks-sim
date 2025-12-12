import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Print Text
 * @blockDescription Prints text on the TFT screen with customizable position, alignment, font size, and colors.
 *
 * @param {field_input} printtext - The text to display
 *   @default "Ola"
 *
 * @param {field_number} xpos - X position for the text
 *   @range 0-300
 *   @default 20
 *
 * @param {field_number} ypos - Y position for the text
 *   @range 0-300
 *   @default 20
 *
 * @param {field_dropdown} align - Text alignment
 *   @options ["Bottom Left", "Bottom Center", "Bottom Right", "Top Left", "Top Center", "Top Right"]
 *   @default "Bottom Left"
 *
 * @param {field_number} fsize - Font size in pixels
 *   @range 8-72
 *   @default 24
 *
 * @param {field_colour} fontcolour - Text color (hex format)
 *   @default #ff0000
 *
 * @param {field_colour} bgcolour - Background color (hex format)
 *   @default #2308f3ff
 *
 * @example
 * // Print "Hello" at position (20, 20) with 24px font
 * s" Hello" 20 20 $ff0000 $000000 24 BL_DATUM displayText
 */

export const blockType = 'print_text';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'printtext',
			text: 'Ola',
			type: 'field_input',
		},
		{
			name: 'print',
			type: 'input_dummy',
		},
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
			max: 72,
			min: 8,
			name: 'fsize',
			type: 'field_number',
			value: 24,
		},
		{
			colour: '#ff0000',
			name: 'fontcolour',
			type: 'field_colour',
		},
		{
			colour: '#2308f3ff',
			name: 'bgcolour',
			type: 'field_colour',
		},
		{
			name: 'font_size',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.PRINT.block,
	helpUrl: '',
	message0:
		'Print Text: %1 %2 Location:  X: %3  Y: %4 Align: %5 %6 Font Size: %7  Font Color: %9 BG Color: %8 %10',
	nextStatement: [null],
	previousStatement: [null],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_printtext = block.getFieldValue('printtext');
	const number_xpos = block.getFieldValue('xpos');
	const number_ypos = block.getFieldValue('ypos');
	const dropdown_align = block.getFieldValue('align');
	const number_fsize = block.getFieldValue('fsize');
	const font_colour = block.getFieldValue('fontcolour');
	const bg_colour = block.getFieldValue('bgcolour');

	var code = `s" ${text_printtext}" ${number_xpos} ${number_ypos} ${font_colour.replace('#', '$')} ${bg_colour.replace('#', '$')} ${number_fsize}  ${dropdown_align} displayText\r`;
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
