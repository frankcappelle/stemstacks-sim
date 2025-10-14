import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'display_text';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'printtext',
			text: 'Hello',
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
		{
			name: 'font_size',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.PRINT.block,
	helpUrl: '',
	message0:
		'Print Text: %1 %2 Location:  X: %3  Y: %4 Align: %5 %6 Font Size: %7  Font Color: %8 BG Color: %9 %10',
	nextStatement: ['dictionary', 'setup', 'any'],
	previousStatement: ['dictionary', 'setup', 'any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_printtext = block.getFieldValue('printtext');
	const number_xpos = block.getFieldValue('xpos');
	const number_ypos = block.getFieldValue('ypos');
	const dropdown_align = block.getFieldValue('align');
	const dropdown_fstyle = block.getFieldValue('fstyle');
	const font_colour = block.getFieldValue('fontcolour');
	const bg_colour = block.getFieldValue('bgcolour');

	var code = `${dropdown_fstyle} s" ${text_printtext}" ${number_xpos} ${number_ypos} ${font_colour.replace('#', '$')} ${bg_colour.replace('#', '$')} ${dropdown_align} displayText unloadfont\r`;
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
