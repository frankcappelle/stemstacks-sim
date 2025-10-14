import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { DYNAMIC_ACTIONS, handleDynamicDependencies } from '@forth-blockly/utils';

// Define meter block ID
export const blockType = 'horizonat_slide';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'SS_NAME',
			text: 'hs1',
			type: 'field_input',
		},
		{
			name: 'HS_LABEL',
			text: 'HSlider',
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
	message0: 'Horizontal Slider Name:  %1 Horizontal Slider Label:  %2 %3 Xpos:  %4 Ypos:  %5 ',

	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Add a slider with customizable properties',
	type: blockType,
};

// Forth code generator
forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	generator.STATEMENT_PREFIX = '';

	const ssName = `w_${block.getFieldValue('SS_NAME').replace(/ /g, '_')}`;
	const ssLabel = block.getFieldValue('HS_LABEL');
	const posX = block.getFieldValue('xpos');
	const posY = block.getFieldValue('ypos');

	const code = `z" ${ssLabel}" 0 ${posX} ${posY}  s" buildHslide ${ssName}" evaluate \r`;
	return code;
};

// Canvas generator
canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const ssLabel: string = block.getFieldValue('HS_LABEL');
	const posX = parseFloat(block.getFieldValue('xpos'));
	const posY = parseFloat(block.getFieldValue('ypos'));

	let code = '';

	// Begin path for white background
	code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for white background
	code += '{"command":"setFillStyle","args":["#504f4f"]}';
	code += ',';

	code += `{"command":"roundRect","args":[${posX},${posY},110,30,3]}`;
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
	code += `{"command":"roundRect","args":[${posX},${posY},15,30,3]}`;
	code += ',';

	code += `{"command":"roundRect","args":[${posX},${posY + 14},110,3,0]}`;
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
	code += `{"command":"fillText","args":["${ssLabel}",${posX + 50},${posY + 45}]}`;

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
