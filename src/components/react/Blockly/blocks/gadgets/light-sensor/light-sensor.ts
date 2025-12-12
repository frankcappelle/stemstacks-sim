import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Read Light Sensor
 * @blockDescription Reads the light level value from a light sensor connected to the specified port.
 *
 * @param {field_dropdown} light_sensor_dd - Light sensor number
 *   @options ["LS1", "LS2"]
 *   @default "LS1"
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Read light sensor 1 from selected port
 * 0 P1 getLightSensor
 */

export const blockType = 'light_sensor_function';

const PORT_NAME = PORT_NAMES.LIGHT_LEVEL;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'light_sensor_dd',
			options: [
				['LS1', '0'],
				['LS2', '1'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=light%20sensor%20function',
	inputsInline: false,
	message0: 'Read Light Sensor%1 From Port%2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Read the value from a light sensor connected to the specified port.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const light_sensor_dd = block.getFieldValue('light_sensor_dd');
	const code = `${light_sensor_dd} ${dropdown_ddgc} getLightSensor `;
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
