import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'manual_entry';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'my_code',
			text: 'nop',
			type: 'field_multilinetext',
		},
	],
	colour: COLOR_MAP.METER.block,
	helpUrl: '',
	message0: 'Manual Code Entry:%1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_my_code = block.getFieldValue('my_code');
	const code = `${text_my_code} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
