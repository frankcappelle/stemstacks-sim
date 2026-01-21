import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Math Words
 * @blockDescription Performs integer arithmetic operations (+, -, *, /) on values from the stack.
 *
 * @param {field_dropdown} mathwords - The arithmetic operation to perform
 *   @options ["+", "-", "*", "/"]
 *   @default "+"
 *
 * @example
 * \ Add two numbers
 * 2 5 + . ( 7 )
 *
 * \ Subtract numbers
 * 7 4 - . ( 3 )
 *
 * \ Multiply numbers
 * 5 3 * . ( 15 )
 *
 * \ Divide numbers
 * 10 2 / . ( 5 )
 */

export const blockType = 'math_words';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'mathwords',
			options: [
				['plus +', '+ '],
				['minus -', '- '],
				['multiply *', '* '],
				['divide /', '/ '],
			],
			type: 'field_dropdown',
		},
		{
			name: 'mw1',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.MATH.block,
	helpUrl: '',
	message0: 'Math Words:  %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_mathwords = block.getFieldValue('mathwords');
	var code = `${dropdown_mathwords}`;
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
