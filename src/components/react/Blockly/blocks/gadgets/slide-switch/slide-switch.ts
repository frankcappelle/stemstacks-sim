import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Read Slide Switch
 * @blockDescription Reads the state of a slide switch connected to the specified port.
 *
 * @param {field_dropdown} slide_switch - Switch number to read
 *   @options ["SS1", "SS2", "SS3", "SS4"]
 *   @default "SS1"
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Read slide switch 1 from selected port
 * 1 P1 readSlideSwitch
 */

export const blockType = 'slide_switch_function';

const PORT_NAME = PORT_NAMES.SLIDE_SWITCH;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'slide_switch',
			options: [
				['SS1', '1'],
				['SS2', '2'],
				['SS3', '3'],
				['SS4', '4'],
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
	message0: 'Read Slide Switch%1on Port%2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const slide_switch_dd = block.getFieldValue('slide_switch');
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const code = `${slide_switch_dd}  ${dropdown_ddgc} readSlideSwitch `;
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
