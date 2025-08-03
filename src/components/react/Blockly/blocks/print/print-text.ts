import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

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
				['Left', 'left'],
				['Center', 'center'],
				['Right', 'right'],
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
			name: 'weight',
			options: [
				['Lighter', 'lighter'],
				['Normal', 'normal'],
				['Bold', 'bold'],
			],
			type: 'field_dropdown',
		},
		{
			colour: '#ff0000',
			name: 'colour',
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
		'Print Text: %1 %2 Location:  X: %3  Y: %4 Align:  %5 %6 Font Size: %7 Font Weight:  %8 Font Color: %9 %10',
	nextStatement: null,
	previousStatement: null,
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_printtext = block.getFieldValue('printtext');
	const number_xpos = block.getFieldValue('xpos');
	const number_ypos = block.getFieldValue('ypos');
	const dropdown_align = block.getFieldValue('align');
	const number_fsize = block.getFieldValue('fsize');
	const dropdown_weight = block.getFieldValue('weight');
	const colour_colour = block.getFieldValue('colour');

	var code = `z" ${text_printtext}" ${number_xpos} ${number_ypos} ${colour_colour.replace('#', '$')} ${number_fsize} ${dropdown_weight} ${dropdown_align} w_displayText\r`;
	return code;
};

canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_printtext = block.getFieldValue('printtext');
	const number_xpos = block.getFieldValue('xpos');
	const number_ypos = block.getFieldValue('ypos');
	const dropdown_align = block.getFieldValue('align');
	const number_fsize = block.getFieldValue('fsize');
	const dropdown_weight = block.getFieldValue('weight');
	const colour_colour = block.getFieldValue('colour');

	// Generate properly formatted individual JSON command strings
	let code = '';

	// Set text style
	code += `{"command":"setFillStyle","args":["${colour_colour}"]}`;
	code += ',';

	// Set font
	code += `{"command":"setFont","args":["${dropdown_weight} ${number_fsize}px Arial"]}`;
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
