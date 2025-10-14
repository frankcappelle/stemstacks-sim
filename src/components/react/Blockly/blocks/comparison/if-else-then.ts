import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'if_else_then';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'true_false',
			options: [
				['TRUE?', '0 <> '],
				['FALSE?', '0 = '],
			],
			type: 'field_dropdown',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'if_true',
			type: 'input_statement',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'if_false',
			type: 'input_statement',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.COMPARISON.block,
	helpUrl: '',
	message0: 'IF %1 %2 do %3 ELSE %4 do %5 THEN move on %6',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	const dropdown_true_false = block.getFieldValue('true_false');
	const cond_if_true = generator.statementToCode(block, 'if_true');
	const cond_if_false = generator.statementToCode(block, 'if_false');
	const code = `${dropdown_true_false} IF ${cond_if_true} ELSE ${cond_if_false} THEN `;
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
