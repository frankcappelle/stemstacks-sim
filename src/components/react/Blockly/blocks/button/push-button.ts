import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { DYNAMIC_ACTIONS, handleDynamicDependencies } from '@forth-blockly/utils';

import { PUSH_BUTTON_IMAGE } from './_images';

/**
 * @blockName Push Button
 * @blockDescription Creates a push button widget on the TFT screen. The button can be positioned anywhere on the screen with customizable name, label, position, and color.
 *
 * @param {field_input} value - Internal name/identifier for the button
 *   @default "push button 1"
 *
 * @param {field_input} label - Text label displayed on the button
 *   @default "Push"
 *
 * @param {field_slider} x_pos - X position of the button on the screen
 *   @range 0-260
 *   @step 1
 *   @default 0
 *
 * @param {field_slider} y_pos - Y position of the button on the screen
 *   @range 0-260
 *   @step 1
 *   @default 0
 *
 * @param {field_colour} color - Color of the button (hex format)
 *   @default #ff0000
 *
 * @example
 * // Create a red push button at position (50, 100) with label "Push"
 * z" Push" 50 100 $ff0000  s" buildPushButton  w_push_button_1" evaluate
 */

export const blockType = 'push_button';

export const blockJsonDefinition = {
	args0: [
		{
			align: 'CENTRE',
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			alt: '*',
			flipRtl: 'FALSE',
			height: 50,
			src: PUSH_BUTTON_IMAGE.base64,
			type: 'field_image',
			width: 50,
		},
		{
			align: 'CENTRE',
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'value',
			text: 'push button 1',
			type: 'field_input',
		},
		{
			name: 'label',
			text: 'Push',
			type: 'field_input',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			max: 260,
			min: 0,
			name: 'x_pos',
			step: 1,
			type: 'field_slider',
			value: 0,
		},
		{
			max: 260,
			min: 0,
			name: 'y_pos',
			step: 1,
			type: 'field_slider',
			value: 0,
		},
		{
			colour: '#ff0000',
			name: 'color',
			type: 'field_colour',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.BUTTON.block,
	helpUrl: '',
	message0: 'Push Button %1 %2 %3 Name: %4 Label: %5 %6 Position X: %7  Y: %8 Color: %9 %10',
	nextStatement: [null],
	previousStatement: [null],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_value = block.getFieldValue('value');
	const text_label = block.getFieldValue('label');
	const text_x_pos = block.getFieldValue('x_pos');
	const text_y_pos = block.getFieldValue('y_pos');
	const colour_color = block.getFieldValue('color');

	var code = ` z" ${text_label}" ${text_x_pos} ${text_y_pos} ${colour_color.replace('#', '$')}  s" buildPushButton  ${`w_${text_value.replace(/ /g, '_')}`}" evaluate `;
	return code;
};

canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	// const text_value = block.getFieldValue('value');
	const text_label = block.getFieldValue('label');
	const text_x_pos = block.getFieldValue('x_pos');
	const text_y_pos = block.getFieldValue('y_pos');
	const colour_color = block.getFieldValue('color');

	// Generate properly formatted individual JSON command strings
	let code = '';

	// Begin path for white background
	code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for white background
	code += '{"command":"setFillStyle","args":["white"]}';
	code += ',';

	// Draw white rounded rectangle background
	code += `{"command":"roundRect","args":[${Number(text_x_pos)},${Number(text_y_pos)},60,60,5]}`;
	code += ',';

	// Fill the background
	code += '{"command":"fill","args":[]}';
	code += ',';

	// Begin path for colored inner button
	code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for inner button
	code += `{"command":"setFillStyle","args":["${colour_color}"]}`;
	code += ',';

	// Draw colored inner rounded rectangle
	code += `{"command":"roundRect","args":[${Number(text_x_pos) + 3},${Number(text_y_pos) + 3},54,54,4]}`;
	code += ',';

	// Fill the inner button
	code += '{"command":"fill","args":[]}';
	code += ',';

	// Set text style
	code += '{"command":"setFillStyle","args":["white"]}';
	code += ',';

	// Set font
	code += '{"command":"setFont","args":["16px arial"]}';
	code += ',';

	// Center text horizontally
	code += '{"command":"setTextAlign","args":["center"]}';
	code += ',';

	//Center text vertically
	code += '{"command":"setTextBaseline","args":["middle"]}';
	code += ',';

	// Draw the button text
	code += `{"command":"fillText","args":["${text_label}",${Number(text_x_pos) + 30},${Number(text_y_pos) + 30}]}`;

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
