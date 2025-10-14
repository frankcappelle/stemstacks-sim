import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

export const blockType = 'oled_circ_function';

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
			name: 'DIA',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'NAME1',
			type: 'input_dummy',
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
			name: 'NAME2',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'OLED-Circle Xpos: %1 Ypos: %2 Dia: %3 %4 Color: %5 Filled: %6 Port:%7',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const number_xpos = block.getFieldValue('XPOS');
	const number_ypos = block.getFieldValue('YPOS');
	const number_dia = block.getFieldValue('DIA');
	const colour_color = block.getFieldValue('COLOR');
	const filled_color = block.getFieldValue('FILLED');
	const code = `${dropdown_ddgc} c@ 1- 4 / 1+ ${number_xpos} ${number_ypos} ${number_dia} ${number_dia} ${colour_color} ${filled_color} ss_oledEllipse `;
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
