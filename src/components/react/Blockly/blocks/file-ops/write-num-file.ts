import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'write_num_file';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'FILENAME',
			text: 'test.csv',
			type: 'field_input',
		},

		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.PRINT.block,
	helpUrl: '',
	message0: 'Append Number to CSV File %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	var code = ` num>$ s" /sd/${block.getFieldValue('FILENAME')}" appendToFile s" ," s" /sd/${block.getFieldValue('FILENAME')}" appendToFile `;
	return code;
};

canvasGenerator.forBlock[blockType] = (_block: Block, _generator: CodeGenerator) => {
	// Generate properly formatted individual JSON command strings
	const code = '';
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
