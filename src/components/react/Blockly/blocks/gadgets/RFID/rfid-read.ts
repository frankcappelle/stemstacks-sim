import { Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

/**
 * @blockName RFID Read
 * @blockDescription Waits for and reads data from an RFID card/tag.
 *
 * @example
 * // Wait for RFID card and read data
 * waitForRFID RFIDdata
 */

export const blockType = 'rfid_read_function';

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'RFID-Read',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (_blocks, _generator: CodeGenerator) => {
	const code = `waitForRFID RFIDdata `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
