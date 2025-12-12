import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Text Code Entry
 * @blockDescription Outputs text to the terminal display. Use for printing messages and debugging.
 *
 * @param {field_input} term_code - The text to output to terminal
 *   @default "Hello World"
 *
 * @example
 * // Print "Hello World" to terminal
 * ." Hello World"
 */

export const blockType = 'term_entry';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'term_code',
			text: ' Hello World ',
			type: 'field_input',
		},
	],
	colour: COLOR_MAP.COMPARISON.block,
	helpUrl: '',
	message0: 'Text Code Entry:%1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_term_code = block.getFieldValue('term_code');
	const code = `." ${text_term_code}" `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
