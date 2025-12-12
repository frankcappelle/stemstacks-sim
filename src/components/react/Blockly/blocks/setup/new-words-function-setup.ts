import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName My Dictionary
 * @blockDescription Container block for defining custom Forth words (functions). Blocks placed here become reusable words in the Forth dictionary.
 *
 * @param {input_statement} newwords - Dictionary entries and variable/word definitions
 *
 * @example
 * // Define custom words in the dictionary section
 * : myWord 1 2 + . ;
 */

export const blockType = 'new_words_function_setup';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			check: ['dictionary'],
			name: 'newwords',
			type: 'input_statement',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: 225,
	helpUrl: '',
	inputsInline: false,
	message0: 'My Dictionary %1 %2 %3',
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	const statement_words = generator.statementToCode(block, 'newwords');

	const code = `${statement_words} \n`;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.setDeletable(false);
		this.setMovable(false);
	},
};
