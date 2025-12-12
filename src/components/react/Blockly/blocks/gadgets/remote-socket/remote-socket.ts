import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Remote Socket
 * @blockDescription Controls a remote socket (power outlet) connected to the specified port.
 *
 * @param {field_dropdown} ONOFF - Socket state
 *   @options ["ON", "OFF"]
 *   @default "ON"
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Turn socket on
 * P1 socketOn
 */

export const blockType = 'remote_socket';

const PORT_NAME = PORT_NAMES.REMOTE_SOCKET;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'ONOFF',
			options: [
				['ON', '1'],
				['OFF', '0'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'socket',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'Remote Socket:  %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const ON_OFF = block.getFieldValue('ONOFF');
	let code: string;
	if (ON_OFF === '1') {
		code = `${dropdown_ddgc} socketOn `;
	} else {
		code = `${dropdown_ddgc} socketOff `;
	}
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
