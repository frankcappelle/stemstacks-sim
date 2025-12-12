import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName RC Servo
 * @blockDescription Sets the position of an RC servo motor connected to the specified port.
 *
 * @param {field_number} position - Servo position (0-180 degrees)
 *   @range 0-180
 *   @default 0
 *
 * @param {field_dropdown} rc_servo - Servo number
 *   @options ["1", "2"]
 *   @default "1"
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Set servo 1 to 90 degrees
 * 90 P1 1 moveServo
 */

export const blockType = 'rc_servo';

const PORT_NAME = PORT_NAMES.SERVO;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			max: 180,
			min: 0,
			name: 'position',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'rc_servo',
			options: [
				['1', '1'],
				['2', '2'],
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
	message0: 'Set Position to%1 on RC Servo%2 at Port%3',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const rcservo_dd = block.getFieldValue('rc_servo');
	const position_dd = block.getFieldValue('position');
	const port_dd = block.getFieldValue(dynamicFields.port_dropdown);
	const code = `${position_dd} ${port_dd} ${rcservo_dd} moveServo `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
		const portUtils = PortUtils.getInstance();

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
