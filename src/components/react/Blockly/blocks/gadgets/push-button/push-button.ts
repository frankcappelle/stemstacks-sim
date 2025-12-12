import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Read Push Button
 * @blockDescription Reads the state of a push button connected to the specified port.
 *
 * @param {field_dropdown} button_pressed - Button number to read
 *   @options ["PB1", "PB2", "PB3", "PB4"]
 *   @default "PB1"
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Read button 1 from selected port
 * P1 1 readButton
 */

export const blockType = 'push_button_pushed';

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
	message0: 'Read Button%1 From Port%2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const button_pressed = block.getFieldValue('button_pressed');
	const code = `${dropdown_ddgc} ${button_pressed}  readButton `;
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
