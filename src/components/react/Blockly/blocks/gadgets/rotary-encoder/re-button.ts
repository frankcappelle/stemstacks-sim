import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Rotary Encoder Button
 * @blockDescription Reads the button state of the rotary encoder on a specific port.
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Read encoder button on port
 * P1 getRotaryEncoderButton
 */

export const blockType = 're_button_value';

const PORT_NAME = PORT_NAMES.ROTARY_ENCODER;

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
	helpUrl: '',
	inputsInline: false,
	message0: 'Get Roatary Encoder Button Port: %1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const code = ` ${dropdown_ddgc} getRotaryEncoderButton `;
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
