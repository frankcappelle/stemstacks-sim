import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { DYNAMIC_ACTIONS, handleDynamicDependencies } from '@forth-blockly/utils';

/**
 * @blockName Vertical Slider
 * @blockDescription Creates a vertical slider widget on the TFT screen. The slider can be positioned anywhere on the screen with customizable name and label.
 *
 * @param {field_input} value - Internal name/identifier for the slider
 *   @default "vs1"
 *
 * @param {field_input} label - Text label displayed below the slider
 *   @default "VSlider"
 *
 * @param {field_slider} xpos - X position of the slider on the screen
 *   @range 0-320
 *   @step 1
 *   @default 0
 *
 * @param {field_slider} ypos - Y position of the slider on the screen
 *   @range 0-320
 *   @step 1
 *   @default 0
 *
 * @example
 * // Create a vertical slider at position (200, 30) with label "Volume"
 * z" Volume" 0 200 30  s" buildVSlide w_vs1" evaluate
 */

// Define meter block ID
export const blockType = 'vertical_slide';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'value',
			text: 'vs1',
			type: 'field_input',
		},
		{
			name: 'label',
			text: 'VSlider',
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
	message0: 'Vertical Slider Name:  %1 Vertical Slider Label:  %2 %3 Xpos:  %4 Ypos:  %5 ',
	nextStatement: [null],
	previousStatement: [null],
	tooltip: 'Add a slider with customizable properties',
	type: blockType,
};

// Forth code generator
forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	generator.STATEMENT_PREFIX = '';

	const name = `w_${block.getFieldValue('value').replace(/ /g, '_')}`;
	const label = block.getFieldValue('label');
	const posX = block.getFieldValue('xpos');
	const posY = block.getFieldValue('ypos');

	const code = `z" ${label}" 0 ${posX} ${posY}  s" buildVSlide ${name}" evaluate \r`;
	return code;
};

// Canvas generator
canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const label: string = block.getFieldValue('label');
	const posX = block.getFieldValue('xpos');
	const posY = block.getFieldValue('ypos');

	// Generate properly formatted individual JSON command strings
	let code = '';

	// Begin path for white background
	code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for white background
	code += '{"command":"setFillStyle","args":["#504f4f"]}';
	code += ',';

	code += `{"command":"roundRect","args":[${posX},${posY},30,110,3]}`;
	code += ',';

	// Fill the background
	code += '{"command":"fill","args":[]}';
	code += ',';

	// Begin path for white background
	code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for white background
	code += '{"command":"setFillStyle","args":["#b8b5b5"]}';
	code += ',';

	// Draw white rounded rectangle background
	code += `{"command":"roundRect","args":[${posX},${posY + 100},30,15,3]}`;
	code += ',';

	code += `{"command":"roundRect","args":[${posX + 14},${posY},3,110,0]}`;
	code += ',';

	// Fill the background
	code += '{"command":"fill","args":[]}';
	code += ',';

	code += `{"command":"setFillStyle","args":["white"]}`;
	code += ',';

	// Set font
	code += `{"command":"setFont","args":[ "16px Arial"]}`;
	code += ',';

	// Center text horizontally
	code += `{"command":"setTextAlign","args":["center"]}`;
	code += ',';

	// Draw filled text
	code += `{"command":"fillText","args":["${label}",${posX + 15},${posY + 130}]}`;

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
