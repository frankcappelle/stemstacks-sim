import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Temperature Probe
 * @blockDescription Reads temperature from the selected probe or on-board sensor connected to a port.
 *
 * @param {field_dropdown} OPTION - Temperature source selection
 *   @options ["Probe", "On Board"]
 *   @default "Probe"
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Read temperature from probe on selected port
 * 0 P1 + @ Temperature
 */

export const blockType = 'temperature_probe';

const PORT_NAME = PORT_NAMES.TEMPERATURE;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'OPTION',
			options: [
				['Probe', '0'],
				['On Board', '1'],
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
	message0: 'Read Temperature%1From Port%2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Reads the temperature from the selected probe or on-board sensor.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const option = block.getFieldValue('OPTION');
	const code = ` ${option} ${dropdown_ddgc} + @ Temperature `;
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
