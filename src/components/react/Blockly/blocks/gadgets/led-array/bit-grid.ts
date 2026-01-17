import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Bit Grid
 * @blockDescription Sets the bits in a 4x1 LED array using a bitmap interface. Includes an inline real-time decimal value display.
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
	tooltip: 'Set the bits in a 4x1 LED array.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const grid_value = block.getFieldValue('FIELDNAME');
	const code = ` %${grid_value.join('').replace(/,/g, '')} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.inputList[0].appendField('Dec Value:').appendField('0', 'DEC_VALUE');

		this.onchange = (event: Events.Abstract) => {
			if (!this.workspace || this.workspace.isDragging() || event.type === Events.BLOCK_MOVE) {
				return;
			}
			const gridValue = this.getFieldValue('FIELDNAME');
			if (gridValue && Array.isArray(gridValue) && gridValue[0]) {
				const bits = gridValue[0];
				const decValue = parseInt(bits.join(''), 2);
				this.setFieldValue(decValue.toString(), 'DEC_VALUE');
			}
		};
	},
};
