import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Wait For High
 * @blockDescription Waits for a high pulse on the specified push button pin.
 *
 * @param {field_dropdown} button_pressed - Button pin to wait for
 *   @options ["PB1", "PB2", "PB3", "PB4"]
 *   @default "PB1"
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Wait for high on PB1
 * P1 1 waitForHighPulse
 */

export const blockType = 'push_button_function';

const PORT_NAME = PORT_NAMES.PUSH_BUTTON;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'button_pressed',
			options: [
				['PB1', '1'],
				['PB2', '2'],
				['PB3', '3'],
				['PB4', '4'],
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
	message0: 'Wait for High on Pin %1Port %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const button_pressed = block.getFieldValue('button_pressed');
	const code = `${dropdown_ddgc} ${button_pressed} waitForHighPulse `;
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
