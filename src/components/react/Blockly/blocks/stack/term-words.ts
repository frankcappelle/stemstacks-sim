import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Terminal Output
 * @blockDescription Provides terminal output operations for displaying numbers and formatting.
 *
 * @param {field_dropdown} term_ops - The terminal operation to perform
 *   @options ["Print Number", "CR"]
 *   @default "Print Number"
 *
 * @example
 * // Print the top stack number to terminal
 * .
 */

export const blockType = 'term_ops';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'term_ops',
			options: [
				['Print Number', '.'],
				['CR', 'CR'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.COMPARISON.block,
	helpUrl: '',
	message0: 'Terminal Output: %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const term_word = block.getFieldValue('term_ops');
	var code = `${term_word} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
