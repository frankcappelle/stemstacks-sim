import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Begin Until
 * @blockDescription Creates a conditional loop that executes the enclosed statements repeatedly until a condition becomes true. The loop continues as long as the condition on the stack is false.
 *
 * @param {input_statement} begin_until - The statements to execute in each loop iteration
 *
 * @example
 * // Loop until a condition is met
 * Begin do_something check_condition Until
 */

export const blockType = 'begin_until';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			check: 'any',
			name: 'begin_until',
			type: 'input_statement',
		},
		{
			name: 'until',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.COMPARISON.block,
	helpUrl: 'https://stemstacks.org/help/help.html?search=begin_until',
	message0: 'Begin %1 %2 Until? %3',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Begin ... Until block',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	var code = `Begin ${generator.statementToCode(block, 'begin_until')} Until `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
