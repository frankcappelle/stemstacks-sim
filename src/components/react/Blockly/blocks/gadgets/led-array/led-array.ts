import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName LED Array
 * @blockDescription Writes data to an LED array connected to the specified port.
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Write to LED array on port
 * P1 writeLedArray
 */

export const blockType = 'led_array';

const PORT_NAME = PORT_NAMES.LED_BANK;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	allowedSections: ['Dictionary', 'Setup', 'Loop'],
	args0: [],
	category: 'Setup',
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=led%20array',
	imageUrl: 'https://stemstacks.org/help/images/led-array.png',
	inputsInline: false,
	message0: '',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'ToolTip Text.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const _grid_value = block.getFieldValue('FIELDNAME');
	const code = `${dropdown_ddgc} writeLedArray `;
	return code.replace(/,/g, '');
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
		const portUtils = PortUtils.getInstance();

		//this.appendDummyInput()
		this.appendEndRowInput()
			.appendField('Write LED Array At Port')
			.appendField(portUtils.createPortDropdown(PORT_NAME), dynamicFields.port_dropdown);

		this.onchange = ({ type }: Events.Abstract) => {
			if (type === Events.BLOCK_CREATE) {
				portUtils.populateBlockPort(this, PORT_NAME, dynamicFields.port_dropdown);
			}
		};
	},
};
