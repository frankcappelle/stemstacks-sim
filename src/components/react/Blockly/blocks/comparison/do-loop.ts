import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'do_loop';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'LIMIT',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'START',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'INCREMENT',
			type: 'field_number',
			value: 1,
		},
		{
			name: 'COUNTER',
			type: 'input_dummy',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'WORDS',
			type: 'input_statement',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.COMPARISON.block,
	helpUrl: '',
	message0: 'Counted Do...Loop %1 Limit:%2 %3 Start:%4 Increment:%5 %6 DO %7 %8 LOOP %9',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	var code = `${block.getFieldValue('LIMIT')} ${block.getFieldValue('START')} do ${generator.statementToCode(block, 'WORDS')} ${block.getFieldValue('INCREMENT')} +loop `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
