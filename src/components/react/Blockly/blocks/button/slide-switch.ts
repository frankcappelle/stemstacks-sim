import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { DYNAMIC_ACTIONS, handleDynamicDependencies } from '@forth-blockly/utils';

/**
 * @blockName Slide Switch
 * @blockDescription Creates a slide switch widget on the TFT screen. The switch can be toggled on/off and positioned anywhere on the screen.
 *
 * @param {field_input} value - Internal name/identifier for the switch
 *   @default "ss1"
 *
 * @param {field_input} label - Text label displayed below the switch
 *   @default "SLIDER"
 *
 * @param {field_slider} xpos - X position of the switch on the screen
 *   @range 0-320
 *   @step 1
 *   @default 0
 *
 * @param {field_slider} ypos - Y position of the switch on the screen
 *   @range 0-320
 *   @step 1
 *   @default 0
 *
 * @example
 * // Create a slide switch at position (100, 50) with label "Power"
 * 0  z" Power" 100 50 s" buildSlideSwitch w_ss1" evaluate
 */

// Define meter block ID
export const blockType = 'slide_switch';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'value',
			text: 'ss1',
			type: 'field_input',
		},
		{
			name: 'label',
			text: 'SLIDER',
			type: 'field_input',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			max: 320,
			min: 0,
			name: 'xpos',
			type: 'field_slider',
			value: 0,
		},
		{
			max: 320,
			min: 0,
			name: 'ypos',
			type: 'field_slider',
			value: 0,
		},
	],
	colour: COLOR_MAP.BUTTON.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'Slide Switch Name:  %1 Slide Switch Label:  %2 %3 Xpos: %4 Ypos: %5 ',

	nextStatement: [null],
	previousStatement: [null],
	tooltip: 'Add a slide switch with customizable properties',
	type: blockType,
};

// Forth code generator
forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	generator.STATEMENT_PREFIX = '';

	const ssName = `w_${block.getFieldValue('value')}`;
	const ssLabel = block.getFieldValue('label');
	const posX = block.getFieldValue('xpos');
	const posY = block.getFieldValue('ypos');

	const code = `0  z" ${ssLabel}" ${posX} ${posY} s" buildSlideSwitch ${ssName}" evaluate \r`;
	return code;
};

// Canvas generator
canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const ssLabel: string = block.getFieldValue('label');
	const posX = parseFloat(block.getFieldValue('xpos'));
	const posY = parseFloat(block.getFieldValue('ypos'));
	let code = '';

	// Begin path for white background
	code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for white background
	code += '{"command":"setFillStyle","args":["#526164ff"]}';
	code += ',';

	// Draw white rounded rectangle background
	code += `{"command":"roundRect","args":[${posX},${posY},50,18,9]}`;
	code += ',';

	code += '{"command":"fill","args":[]}';
	code += ',';

	code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for white background
	code += '{"command":"setFillStyle","args":["#b8b5b5"]}';
	code += ',';

	// Draw white rounded rectangle background
	code += `{"command":"roundRect","args":[${posX},${posY},18,18,9]}`;
	code += ',';

	code += '{"command":"fill","args":[]}';
	code += ',';

	code += `{"command":"setFillStyle","args":["white"]}`;
	code += ',';

	// Set font
	code += `{"command":"setFont","args":[ "12px Arial"]}`;
	code += ',';

	// Center text horizontally
	code += `{"command":"setTextAlign","args":["center"]}`;
	code += ',';

	// Draw filled text
	code += `{"command":"fillText","args":["${ssLabel}",${posX + 25},${posY + 31}]}`;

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
