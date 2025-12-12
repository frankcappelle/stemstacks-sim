import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

/**
 * @blockName RFID Select
 * @blockDescription Selects the active RFID port.
 *
 * @example
 * // Select RFID on port 5
 * P5 RFIDSelectPort
 */

export const blockType = 'rfid_select_function';

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'RFID-Select',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (_block: Block, _generator: CodeGenerator) => {
	const code = ` P5 RFIDSelectPort `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
