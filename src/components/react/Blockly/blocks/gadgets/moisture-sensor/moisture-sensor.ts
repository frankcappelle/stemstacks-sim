import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Read Moisture Sensor
 * @blockDescription Reads the moisture level value from a moisture sensor connected to the specified port.
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Read moisture sensor from selected port
 * P1 getMoistureSensor
 */

export const blockType = 'moisture_sensor_function';

const PORT_NAME = PORT_NAMES.MOISTURE;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=moisture%20sensor%20function',
	inputsInline: false,
	message0: 'Read Moisture Sensor From Port',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Read the value from a moisture sensor connected to the specified port.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const code = ` ${dropdown_ddgc} getMoistureSensor `;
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
