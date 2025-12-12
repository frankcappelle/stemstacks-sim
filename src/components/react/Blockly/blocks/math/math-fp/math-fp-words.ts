import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Floating Point Math
 * @blockDescription Performs floating-point arithmetic operations (+, -, *, /) on values from the stack.
 *
 * @param {field_dropdown} fp_math_words - The arithmetic operation to perform
 *   @options ["f+", "f-", "f*", "f/"]
 *   @default "f+"
 *
 * @example
 * // Add two floating point values
 * f+
 */

export const blockType = 'fp_math_words';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'fp_math_words',
			options: [
				['FP plus f+', 'f+ '],
				['FP minus f-', 'f- '],
				['FP multiply f*', 'f* '],
				['FP divide f/', 'f/ '],
			],
			type: 'field_dropdown',
		},
		{
			name: 'fp1',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.MATH.block,
	helpUrl: '',
	message0: 'Floating Point Math: %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_fp_math_words = block.getFieldValue('fp_math_words');
	var code = `${dropdown_fp_math_words}`;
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
