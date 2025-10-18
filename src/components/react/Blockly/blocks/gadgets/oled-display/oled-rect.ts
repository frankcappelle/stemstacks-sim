import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

export const blockType = 'oled_rect_function';

const PORT_NAME = PORT_NAMES.OLED_DISPLAY;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'X',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'Y',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'X2',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'Y2',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'COLOR',
			options: [
				['White', '1'],
				['Black', '0'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'FILLED',
			options: [
				['No', '0'],
				['Yes', '1'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'OLED-Rect X1:%1 Y1:%2 X2:%3 Y2:%4 Color:%5 Filled: %6 Port:%7',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const number_x = block.getFieldValue('X');
	const number_y = block.getFieldValue('Y');
	const number_x2 = block.getFieldValue('X2');
	const number_y2 = block.getFieldValue('Y2');
	const colour_color = block.getFieldValue('COLOR');
	const colour_filled = block.getFieldValue('FILLED');
	const code = `${dropdown_ddgc} c@ 1- 4 / 1+ ${number_x} ${number_y} ${number_x2} ${number_y2} ${colour_color} ${colour_filled} ss_oledRectangle  `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
		const portUtils = PortUtils.getInstance();

		//this.appendDummyInput()
		this.appendEndRowInput().appendField(
			portUtils.createPortDropdown(PORT_NAME),
			dynamicFields.port_dropdown,
		);

		this.onchange = ({ type }: Events.Abstract) => {
			if (type === Events.BLOCK_CREATE) {
				portUtils.populateBlockPort(this, PORT_NAME, dynamicFields.port_dropdown);
			}
		};
	},
};
