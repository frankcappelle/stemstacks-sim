import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

export const blockType = 'oled_drawl_function';

const PORT_NAME = PORT_NAMES.OLED_DISPLAY;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'XPOS',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'YPOS',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'XDIA',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'YDIA',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'color',
			options: [
				['White', '1'],
				['Black', '0'],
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
	message0: 'OLED-Draw Line: X1: %1 Y1: %2 X2: %3 Y2: %4 %5 Color: %6 Port: %7',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const number_x1 = block.getFieldValue('X1');
	const number_y1 = block.getFieldValue('Y1');
	const number_x2 = block.getFieldValue('X2');
	const number_y2 = block.getFieldValue('Y2');
	const colour_color = block.getFieldValue('COLOR');
	const code = `${dropdown_ddgc} c@ 1- 4 / 1+ ${number_x1} ${number_y1} ${number_x2} ${number_y2} ${colour_color}  ss_oledDrawLine `;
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
