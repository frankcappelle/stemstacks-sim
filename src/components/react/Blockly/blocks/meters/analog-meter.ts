import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { DYNAMIC_ACTIONS, handleDynamicDependencies } from '@forth-blockly/utils';

import { METER_IMAGE } from './_images';

// Define meter block ID
export const blockType = 'analog_meter';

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
			src: METER_IMAGE.base64,
			type: 'field_image',
			width: 120,
		},
		{
			align: 'CENTER',
			type: 'input_dummy',
		},

		{
			name: 'value',
			text: 'M1',
			type: 'field_input',
		},
		{
			name: 'meter_size',
			options: [
				['Small', '1.0'],
				['Medium', '1.333'],
				['Large', '1.6'],
				['Extra Large', '2.0'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'label',
			text: 'RPM',
			type: 'field_input',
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
		{
			max: 1000,
			min: -1000,
			name: 'scale_start',
			type: 'field_slider',
			value: 0,
		},
		{
			max: 1000,
			min: -1000,
			name: 'scale_end',
			type: 'field_slider',
			value: 100,
		},
		{
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.METER.block,
	helpUrl: '',
	inputsInline: false,
	message0:
		'Analog Meter %1 %2 %3 Name: %4 ..... Size: %5 ..... Label: %6 %7 Position X: %8 Y: %9  ... Scale: From %10 To %11 %12',
	nextStatement: [null],
	previousStatement: [null],
	tooltip: 'Add an analog meter display with customizable properties',
	type: blockType,
};

// Forth code generator
forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	generator.STATEMENT_PREFIX = '';

	const meterName = `w_${block.getFieldValue('value').replace(/ /g, '_')}`;
	const meterSize = parseFloat(block.getFieldValue('meter_size'));
	const posX = parseFloat(block.getFieldValue('pos_x'));
	const posY = parseFloat(block.getFieldValue('pos_y'));
	const scaleStart = parseFloat(block.getFieldValue('scale_start'));
	const scaleEnd = parseFloat(block.getFieldValue('scale_end'));
	const meterLabel = block.getFieldValue('label');
	const quad = new Array(5);

	for (let i = 0; i < 5; i++) {
		quad[i] = scaleStart + ((scaleEnd - scaleStart) * i) / 4;
	}
	const code = `${posX} ${posY} ${scaleStart}e ${meterSize}e ${scaleStart}e ${scaleEnd}e z" ${meterLabel}" z" ${quad[0]}" z" ${quad[1]}" z" ${quad[2]}" z" ${quad[3]}" z" ${quad[4]}" s" buildAmeter ${meterName}" evaluate \r`;
	return code;
};

// Canvas generator
canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const meterSize = parseFloat(block.getFieldValue('meter_size'));
	const posX = parseFloat(block.getFieldValue('pos_x'));
	const posY = parseFloat(block.getFieldValue('pos_y'));

	const meterName = block.getFieldValue('value');
	const scaleStart = parseFloat(block.getFieldValue('scale_start'));
	const scaleEnd = parseFloat(block.getFieldValue('scale_end'));
	const meterLabel = block.getFieldValue('label');
	const quad = new Array(5);

	for (let i = 0; i < 5; i++) {
		quad[i] = scaleStart + ((scaleEnd - scaleStart) * i) / 4;
	}
	const code = `{"command": "drawAnalogMeter", "args": ["${meterName}", ${posX}, ${posY}, ${scaleStart}, ${meterSize} ,${scaleStart}, ${scaleEnd}, "${meterLabel}", "${quad[0]}", "${quad[1]}", "${quad[2]}", "${quad[3]}", "${quad[4]}"]}`;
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
