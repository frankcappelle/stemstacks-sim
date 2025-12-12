import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Bit Grid LED Array
 * @blockDescription Writes a bitmap pattern to an LED array connected to a port.
 *
 * @param {field_bitmap} FIELDNAME - Bitmap pattern
 *   @default [0,0,0,0]
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Write pattern to LED array
 * %0000 P1 writeLedArray
 */

export const blockType = 'bit_grid_led_array';

const PORT_NAME = PORT_NAMES.LED_BANK;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			alt: {
				text: `No field_bitmap`,
				type: 'field_label',
			},
			colours: {
				empty: '#880000',
				filled: '#ff2200',
			},
			height: 1,
			name: 'FIELDNAME',
			type: 'field_bitmap',
			value: [[0, 0, 0, 0]],
			width: 4,
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'Write LED Bits%1At Port',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const grid_value = block.getFieldValue('FIELDNAME');
	const code = ` %${grid_value} ${dropdown_ddgc} writeLedArray `;
	return code.replace(/,/g, '');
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
