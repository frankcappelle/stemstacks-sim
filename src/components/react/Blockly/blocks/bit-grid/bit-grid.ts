import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Bit Grid (Test)
 * @blockDescription Block used to set the bits in a 4x1 LED array. Each bit can be set to on (filled) or off (empty) to create patterns.
 * This is a second line to demonstrate multiline description support.
 * This is a third line to demonstrate multiline description support.
 *
 * @param {field_bitmap} fieldname - Bitmap field representing the 4x1 LED grid
 *   @default [[0, 0, 0, 0]]
 *
 * @example
 * // Set all LEDs to on (all bits set to 1)
 * Set Bits: [[1, 1, 1, 1]]
 *
 * @example
 * // Create a pattern with first and last LEDs on
 * Set Bits: [[1, 0, 0, 1]]
 */
export const blockType = 'bit_grid_test';

export const blockJsonDefinition = {
	args0: [
		{
			colours: {
				empty: '#880000',
				filled: '#ff0000',
			},
			height: 1,
			name: 'fieldname',
			type: 'field_bitmap',
			value: [[0, 0, 0, 0]],
			width: 4,
		},
	],
	colour: COLOR_MAP.BUTTON.block,
	message0: 'Set Bits: %1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	type: 'test_field_bitmap',
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const grid_value = block.getFieldValue('fieldname');
	var code = `${grid_value}`;
	code = `${code.replace(/,/g, ' ')} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
