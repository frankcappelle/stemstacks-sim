import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

//import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Set Radar (Bit Grid)
 * @blockDescription Sets bits for a 6x6 radar grid display.
 *
 * @param {field_bitmap} FIELDNAME - Bitmap pattern
 *
 * @example
 * // Set radar bits
 * %000000
 */

export const blockType = 'set_radar_bit_grid';

export const blockJsonDefinition = {
	args0: [
		{
			colours: {
				empty: '#880000',
				filled: '#ff0000',
			},
			height: 6,
			name: 'FIELDNAME',
			type: 'field_bitmap',
			value: [
				[2, 2, 2, 0, 0, 0],
				[0, 0, 0, 0, 0, 0],
				[0, 0, 0, 0, 0, 0],
				[0, 0, 0, 0, 0, 0],
				[1, 0, 0, 0, 0, 1],
				[1, 1, 0, 0, 1, 1],
			],
			width: 6,
		},
	],
	colour: COLOR_MAP.GADGET.block,
	message0: 'Set Bits: %1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	type: 'test_field_bitmap',
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const grid_value = block.getFieldValue('FIELDNAME');
	var code = `${` %${grid_value}`.replace(/,/g, '')} `;
	//code = code;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
