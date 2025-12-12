import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Bit Grid
 * @blockDescription Sets the bits in a 4x1 LED array using a bitmap interface.
 *
 * @param {field_bitmap} FIELDNAME - Bitmap pattern
 *   @default [0,0,0,0]
 *
 * @example
 * // Set bits matching pattern
 * %0000
 */

export const blockType = 'bit_grid';

export const blockJsonDefinition = {
	args0: [
		{
			colours: {
				empty: '#880000',
				filled: '#ff0000',
			},
			height: 1,
			name: 'FIELDNAME',
			type: 'field_bitmap',
			value: [[0, 0, 0, 0]],
			width: 4,
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '/help?search=bit%20grid',
	message0: 'Set Bits: %1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Set the bits in a 4x1 LED array.',
	type: blockType,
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
