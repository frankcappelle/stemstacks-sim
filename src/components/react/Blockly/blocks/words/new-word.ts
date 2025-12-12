import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName New Word
 * @blockDescription Defines a new custom word (function) that can be called from other parts of the program.
 *
 * @param {field_input} new_word_name - Name for the new word
 *   @default "NewWord"
 *
 * @param {input_statement} CONTAINER - The statements that make up the word's body
 *
 * @example
 * // Define a word named "add_five" that adds 5 to TOS
 * : _add_five 5 + ;
 */

export const blockType = 'new_word';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'new_word_name',
			text: 'NewWord',
			type: 'field_input',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			check: ['any'],
			name: 'CONTAINER',
			type: 'input_statement',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: ': My New Word %1 %2 %3 ; %4',
	nextStatement: ['dictionary', 'setup'],
	previousStatement: ['dictionary', 'setup'],
	tooltip: 'Word Name',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	const text_new_word = block.getFieldValue('new_word_name');
	const statements_container = generator.statementToCode(block, 'CONTAINER');
	const code = `: _${text_new_word.replace(/ /g, '_')} ${statements_container.replace(/ /, '')} ;\n`;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
