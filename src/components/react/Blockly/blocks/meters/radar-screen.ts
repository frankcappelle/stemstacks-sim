import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { DYNAMIC_ACTIONS, handleDynamicDependencies } from '@forth-blockly/utils';

import { RADAR_SCREEN_IMAGE } from './_images';

// Define meter block ID
export const blockType = 'radar_screen_function';

export const blockJsonDefinition = {
	args0: [
		{
			align: 'CENTER',
			type: 'input_dummy',
		},
		{
			alt: '*',
			flipRtl: 'FALSE',
			height: 60,
			src: RADAR_SCREEN_IMAGE.base64,
			type: 'field_image',
			width: 60,
		},
		{
			align: 'CENTER',
			type: 'input_dummy',
		},

		{
			name: 'value',
			text: 'RDR1',
			type: 'field_input',
		},
		{
			name: 'meter_size',
			options: [
				['Small', '1.0'],
				['Medium', '2.0'],
				['Large', '3.0'],
				['Extra Large', '4.0'],
			],
			type: 'field_dropdown',
		},
		{
			type: 'input_dummy',
		},
		{
			max: 160,
			min: 0,
			name: 'pos_x',
			type: 'field_slider',
			value: 0,
		},
		{
			max: 240,
			min: 0,
			name: 'pos_y',
			type: 'field_slider',
			value: 64,
		},
	],
	colour: COLOR_MAP.METER.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'Radar Screen %1 %2 %3 Name:%4 Size:%5  %6 Position X:%7  Y:%8   ',
	nextStatement: true,
	previousStatement: true,
	tooltip: 'Add an radar screen display with customizable properties',
	type: blockType,
};

// Forth code generator
forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	generator.STATEMENT_PREFIX = '';

	const meterName = `w_${block.getFieldValue('value').replace(/ /g, '_')}`;
	const meterSize = parseFloat(block.getFieldValue('meter_size'));
	const posX = parseFloat(block.getFieldValue('pos_x'));
	const posY = parseFloat(block.getFieldValue('pos_y'));
	const code = `${posX} ${posY}  ${meterSize}e s" buildRadarScreen ${meterName}" evaluate \r`;
	return code;
};

// Canvas generator
canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const meterSize = parseFloat(block.getFieldValue('meter_size'));
	const posX = parseFloat(block.getFieldValue('pos_x'));
	const posY = parseFloat(block.getFieldValue('pos_y'));

	// Format as a JSON command for the canvas renderer
	// Use the canvas drawImage function with the "meter" image ID to reference the image in the canvasImages object
	const code = `{"command": "drawCanvasImage", "args": ["${RADAR_SCREEN_IMAGE.id}", ${posX}, ${posY}, ${80 * meterSize}, ${80 * meterSize}]}`;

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
