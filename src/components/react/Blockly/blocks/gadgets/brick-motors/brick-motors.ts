import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

export const blockType = 'brick_motor_control';

const PORT_NAME = PORT_NAMES.BRICK_MOTOR;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'MOTOR',
			options: [
				['A', '0'],
				['B', '1'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'DIRECTION',
			options: [
				['STOP', '-1  '],
				['CW', '1 '],
				['CCW', '0 '],
			],
			type: 'field_dropdown',
		},
		{
			max: 100,
			min: 0,
			name: 'SPEED',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'Set BRICK Motor%1 %2 Speed%3 At Port%4',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const motor_dd = block.getFieldValue('MOTOR');
	const direction_dd = block.getFieldValue('DIRECTION');
	const port_dd = block.getFieldValue(dynamicFields.port_dropdown);
	const speed_dd = block.getFieldValue('SPEED');
	const code = `${port_dd} ${direction_dd} + ${motor_dd} + c@ ${speed_dd} mcpwmSetDuty `;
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
