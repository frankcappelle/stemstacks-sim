import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { DYNAMIC_ACTIONS, handleDynamicDependencies } from '@forth-blockly/utils';

export const blockType = 'tft_button';

export const blockJsonDefinition = {
	args0: [
		{
			max: 260,
			min: 0,
			name: 'x',
			step: 1,
			type: 'field_slider',
			value: 0,
		},
		{
			max: 240,
			min: 0,
			name: 'y',
			step: 1,
			type: 'field_slider',
			value: 0,
		},
		{
			name: '',
			type: 'input_dummy',
		},
		{
			colour: '#ff0000',
			name: 'button_color',
			type: 'field_colour',
		},
		{
			name: 'value',
			text: 'B0',
			type: 'field_input',
		},
		{
			name: '',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.BUTTON.block,
	helpUrl: '',
	message0: 'X:  %1 Y:  %2 %3 Button Color:  %4 Button Text:  %5 %6',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const number_x = block.getFieldValue('x');
	const number_y = block.getFieldValue('y');

	const colour_button_color = block.getFieldValue('button_color');
	const text_button_text = block.getFieldValue('value');

	var code = `z" ${text_button_text}" ${number_x} ${number_y} ${colour_button_color.replace('#', '$')}  buildButton get_${text_button_text}  `;
	return code;
};

canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const number_x = block.getFieldValue('x');
	const number_y = block.getFieldValue('y');
	const colour_button_color = block.getFieldValue('button_color');
	const text_value = block.getFieldValue('value');

	// Generate properly formatted individual JSON command strings
	let code = '';

	// Begin path for white background
	code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for white background
	code += '{"command":"setFillStyle","args":["white"]}';
	code += ',';

	// Draw white rounded rectangle background
	code += `{"command":"roundRect","args":[${Number(number_x)},${Number(number_y)},60,60,5]}`;
	code += ',';

	// Fill the background
	code += '{"command":"fill","args":[]}';
	code += ',';

	// Begin path for colored inner button
	code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for inner button
	code += `{"command":"setFillStyle","args":["${colour_button_color}"]}`;
	code += ',';

	// Draw colored inner rounded rectangle
	code += `{"command":"roundRect","args":[${Number(number_x) + 3},${Number(number_y) + 3},54,54,4]}`;
	code += ',';

	// Fill the inner button
	code += '{"command":"fill","args":[]}';
	code += ',';

	// Set text style
	code += '{"command":"setFillStyle","args":["white"]}';
	code += ',';

	// Set font
	code += '{"command":"setFont","args":["18px arial"]}';
	code += ',';

	// Center text horizontally
	code += '{"command":"setTextAlign","args":["center"]}';
	code += ',';

	// Draw the button text
	code += `{"command":"fillText","args":["${text_value}",${Number(number_x) + 30},${Number(number_y) + 35}]}`;

	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.onChange = (changeEvent: Events.Abstract) => {
			if (changeEvent.type === Events.BLOCK_CREATE || changeEvent.type === Events.BLOCK_CHANGE) {
				handleDynamicDependencies(DYNAMIC_ACTIONS.WIDGET_CHANGE);
			}
		};
		this.destroy = () => {
			handleDynamicDependencies(DYNAMIC_ACTIONS.WIDGET_CHANGE);
		};
	},
};
