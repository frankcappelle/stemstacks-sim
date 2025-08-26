import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { DYNAMIC_ACTIONS, handleDynamicDependencies } from '@forth-blockly/utils';

// Define meter block ID
export const blockType = 'slide_switch';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'SS_NAME',
			text: 'ss1',
			type: 'field_input',
		},
		{
			name: 'SS_LABEL',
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
			type: 'field_number',
			value: 0,
		},
		{
			max: 320,
			min: 0,
			name: 'ypos',
			type: 'field_number',
			value: 0,
		},

	],
	colour: COLOR_MAP.METER.block,
	helpUrl: '',
	inputsInline: false,
	message0:
		'Slide Switch Name:  %1 Slide Switch Label:  %2 %3 Xpos: %4 Ypos: %5 ',

	nextStatement: true,
	previousStatement: true,
	tooltip: 'Add a slide switch with customizable properties',
	type: blockType,
};

// Forth code generator
forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	generator.STATEMENT_PREFIX = '';

	const ssName = `w_${block.getFieldValue('SS_NAME')}`;
	const ssLabel = block.getFieldValue('SS_LABEL');
	const posX = block.getFieldValue('xpos');
	const posY = block.getFieldValue('ypos');

	const code = `0 z" ${ssLabel}" ${posX} ${posY} s" buildSlideSwitch ${ssName}" evaluate \r`;
	return code;
};

// Canvas generator
canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const ssLabel: string = block.getFieldValue('SS_LABEL');
    const buttonColor = block.getFieldValue('button_color');
	const sliderColor = block.getFieldValue('slider_color');
	const posX = parseFloat(block.getFieldValue('xpos'));
	const posY = parseFloat(block.getFieldValue('ypos'));
let code = '';

	// Begin path for white background
	code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for white background
	code += '{"command":"setFillStyle","args":["#504f4fff"]}';
	code += ',';

	// Draw white rounded rectangle background
	code += `{"command":"roundRect","args":[${posX},${posY},50,18,9]}`;
	code += ',';

    code += '{"command":"fill","args":[]}';
	code += ',';
    
    code += '{"command":"beginPath","args":[]}';
	code += ',';
    code += `{"command":"font", args":["30px Arial"]}`; // Sets font to 30px Arial
    code += ',';
    code += `{"command":"fillStyle", args":["white"]}`; 
    code += ',';
    code += `{"command":"fillText","args":["${ssLabel},  ${posX+ 50}, ${posY + 50}]}`;
    code += ',';

    code += '{"command":"beginPath","args":[]}';
	code += ',';

	// Set fill style for white background
	code += '{"command":"setFillStyle","args":["#b8b5b5ff"]}';
	code += ',';

	// Draw white rounded rectangle background
	code += `{"command":"roundRect","args":[${posX+1},${posY+1},17,17,8]}`;
	code += ',';
	
    code += '{"command":"fill","args":[]}';
	code += ',';
	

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
