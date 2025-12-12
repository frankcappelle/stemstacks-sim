import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Brick Motor Control
 * @blockDescription Sets the speed and direction of a BRICK motor connected to the specified port.
 *
 * @param {field_dropdown} MOTOR - Motor selection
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
 * // Set BRICK motor A to clockwise at 50% speed
 * P1 1 + 0 + c@ 50 mcpwmSetDuty
 */

export const blockType = 'brick_motor_control';

const PORT_NAME = PORT_NAMES.BRICK_MOTOR;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	allowedSections: ['Dictionary', 'Setup', 'Loop'],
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
	category: 'Setup',
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=brick%20motor%20control',
	imageUrl: 'https://stemstacks.org/help/images/brick-20motor.png',
	inputsInline: false,
	message0: 'Set BRICK Motor%1 %2 Speed%3 At Port%4',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'ToolTip Text.',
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
