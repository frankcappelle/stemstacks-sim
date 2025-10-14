import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { DYNAMIC_ACTIONS, handleDynamicDependencies } from '@forth-blockly/utils';

// Define meter block ID
export const blockType = 'verticle_slide';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'SS_NAME',
			text: 'vs1',
			type: 'field_input',
		},
		{
			name: 'VS_LABEL',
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
	message0: 'Verticle Slider Name:  %1 Verticle Slider Label:  %2 %3 Xpos:  %4 Ypos:  %5 ',

	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Add a slider with customizable properties',
	type: blockType,
};

// Forth code generator
forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	generator.STATEMENT_PREFIX = '';

	const ssName = `w_${block.getFieldValue('SS_NAME').replace(/ /g, '_')}`;
	const vslabel = block.getFieldValue('VS_LABEL');
	const posX = block.getFieldValue('xpos');
	const posY = block.getFieldValue('ypos');

	const code = `z" ${vslabel}" 0 ${posX} ${posY}  s" buildVSlide ${ssName}" evaluate \r`;
	return code;
};

// Canvas generator
canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const vsLabel: string = block.getFieldValue('VS_LABEL');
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
	code += `{"command":"fillText","args":["${vsLabel}",${posX + 15},${posY + 130}]}`;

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
