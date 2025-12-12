import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Rotary Encoder Min Max
 * @blockDescription Sets the minimum and maximum values for the rotary encoder.
 *
 * @param {field_number} min - Minimum value
 *   @default 0
 *
 * @param {field_number} max - Maximum value
 *   @default 100
 *
 * @param {field_dropdown} port_dropdown - Dynamic port selection
 *
 * @example
 * // Set min to 0 and max to 100
 * 0 100 setMinMax
 */

export const blockType = 're_min_max';

const PORT_NAME = PORT_NAMES.ROTARY_ENCODER;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'min',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'max',
			type: 'field_number',
			value: 100,
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'Roary Encoder Set Min: %1 Set Max: %2 on Port:  %3',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const _dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const remin = block.getFieldValue('min');
	const remax = block.getFieldValue('max');
	const code = ` ${remin} ${remax} setMinMax `;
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
