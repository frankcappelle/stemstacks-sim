import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Do Loop
 * @blockDescription Creates a counted loop that executes the enclosed statements a specific number of times. The loop iterates from start value to limit with a specified increment.
 *
 * @param {field_number} LIMIT - The upper limit value for the loop counter
 *   @default 0
 *
 * @param {field_number} START - The starting value for the loop counter
 *   @default 0
 *
 * @param {field_number} INCREMENT - The step value to add to the counter each iteration
 *   @default 1
 *
 * @param {input_statement} WORDS - The statements to execute in each loop iteration
 *
 * @example
 * // Loop from 0 to 10, incrementing by 1 each time
 * 10 0 do I . 1 +loop
 */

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
	helpUrl: '	https://stemstacks.org/help/#do_loop',
	message0: 'Counted Do...Loop %1 Limit:%2 %3 Start:%4 Increment:%5 %6 DO %7 %8 LOOP %9',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Counted Do...Loop block',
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
