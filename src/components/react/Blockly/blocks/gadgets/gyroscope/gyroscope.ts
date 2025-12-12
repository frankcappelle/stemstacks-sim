import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Gyroscope
 * @blockDescription Gets the XYZ values from a gyroscope sensor connected to the specified port.
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Get gyroscope XYZ values
 * getGyroScopeXY
 */

export const blockType = 'gyroscope_function';

const PORT_NAME = PORT_NAMES.GYROSCOPE;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=gyroscope_function',
	inputsInline: false,
	message0: 'GyroScope: Get XYZ From Port%1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Get the XYZ values from a gyroscope connected to the specified port.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (_block: Block, _generator: CodeGenerator) => {
	const code = `getGyroScopeXY `;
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
