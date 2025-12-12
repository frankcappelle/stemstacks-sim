import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Stack Operators
 * @blockDescription Provides stack manipulation operations for working with values on the Forth data stack.
 *
 * @param {field_dropdown} stack_ops - The stack operation to perform
 *   @options ["Dup", "Drop", "Swap", "Over", "Rot"]
 *   @default "Dup"
 *
 * @example
 * // Duplicate the top stack value
 * DUP
 */

export const blockType = 'stack_ops';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'stack_ops',
			options: [
				['Dup', 'DUP'],
				['Drop', 'DROP'],
				['Swap', 'SWAP'],
				['Over', 'OVER'],
				['Rot', 'ROT'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.COMPARISON.block,
	helpUrl: 'https://stemstacks.org/help/#dup',
	message0: 'Stack Operators: %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Stack operations like Dup, Drop, Swap, Over, and Rot',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const stack_word = block.getFieldValue('stack_ops');
	var code = `${stack_word} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
