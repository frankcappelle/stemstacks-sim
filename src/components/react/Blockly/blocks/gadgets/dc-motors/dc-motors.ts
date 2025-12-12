import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName DC Motor Control
 * @blockDescription Sets the speed and direction of a DC motor connected to the specified port.
 *
 * @param {field_dropdown} motor - Motor selection
 *   @options ["A", "B"]
 *   @default "A"
 *
 * @param {field_dropdown} DIRECTION - Motor direction
 *   @options ["STOP", "CW", "CCW"]
 *   @default "STOP"
 *
 * @param {field_number} SPEED - Motor speed (0-100)
 *   @range 0-100
 *   @default 0
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Set motor A to clockwise at 50% speed
 * P1 0 + 0 + c@ 50 mcpwmSetDuty
 */

export const blockType = 'dc_motor_control';

const PORT_NAME = PORT_NAMES.DC_MOTOR;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'motor',
			options: [
				['A', '0'],
				['B', '2'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'DIRECTION',
			options: [
				['STOP', '-1'],
				['CW', '0'],
				['CCW', '1'],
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
	helpUrl: '/help?search=dc_motor_control',
	inputsInline: false,
	message0: 'Set DC Motor%1%2 Speed%3 At Port%4',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Set the speed of a DC motor connected to the specified port.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const motor_dd = block.getFieldValue('motor');
	const direction_dd = block.getFieldValue('DIRECTION');
	const port_dd = block.getFieldValue(dynamicFields.port_dropdown);
	const speed_dd = block.getFieldValue('SPEED');
	let code: string;
	if (direction_dd !== -1) {
		code = `${port_dd} ${direction_dd} + ${motor_dd} + c@ ${speed_dd} mcpwmSetDuty `;
	} else {
		code = `${port_dd} ${motor_dd} + c@ 0 mcpwmSetDuty `;
	}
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
