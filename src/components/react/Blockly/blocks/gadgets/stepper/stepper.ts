import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Stepper Motor
 * @blockDescription Controls a stepper motor by specifying steps, direction, and speed.
 *
 * @param {field_number} steps - Number of steps to move
 *   @default 0
 *
 * @param {field_dropdown} direction - Motor direction
 *   @options ["CW", "CCW"]
 *   @default "CW"
 *
 * @param {field_dropdown} speed - Motor speed
 *   @options ["Slow", "Med.", "Fast"]
 *   @default "Slow"
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Move stepper 100 steps clockwise at slow speed
 * 100 -1 0 P1 g_stepMotor
 */

export const blockType = 'stepper';

const PORT_NAME = PORT_NAMES.STEP_MOTOR;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'steps',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'direction',
			options: [
				['CW', '-1'],
				['CCW', '1'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'speed',
			options: [
				['Slow', '0'],
				['Med.', '1'],
				['Fast', '2'],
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
	message0: 'Move Stepper%1Steps in the%2Direction%3at%4Speed on Port%5',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const steps = block.getFieldValue('steps');
	const direction_dd = block.getFieldValue('direction');
	const speed_dd = block.getFieldValue('speed');
	const port_dd = block.getFieldValue(dynamicFields.port_dropdown);
	const code = `${steps} ${direction_dd} ${speed_dd} ${port_dd} g_stepMotor `;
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
