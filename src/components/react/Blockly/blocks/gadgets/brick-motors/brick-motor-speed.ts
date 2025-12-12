import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Brick Motor Speed
 * @blockDescription Sets the speed and direction of a BRICK motor.
 *
 * @param {field_dropdown} motor - Motor selection
 *   @options ["A", "B"]
 *   @default "A"
 *
 * @param {field_dropdown} DIRECTION - Motor direction
 *   @options ["CW", "CCW"]
 *   @default "CW"
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Set BRICK motor A speed
 * P1 0 1 + + 0 + c@ swap mcpwmSetDuty
 */

export const blockType = 'brick_motor_speed';

const PORT_NAME = PORT_NAMES.BRICK_MOTOR;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'motor',
			options: [
				['A', '0'],
				['B', '1'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'DIRECTION',
			options: [
				['CW', '0 1'],
				['CCW', '1 0'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '/help?search=brick%20motor%20speed',
	inputsInline: false,
	message0: 'Speed for BRICK Motor%1 %2 At Port%3',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Set the speed of a BRICK motor connected to the specified port.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const motor_dd = block.getFieldValue('motor');
	const direction_dd = block.getFieldValue('DIRECTION');
	const port_dd = block.getFieldValue(dynamicFields.port_dropdown);
	const code = `${port_dd} ${direction_dd} + + ${motor_dd} + c@ swap mcpwmSetDuty `;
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
