import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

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
