import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Floating Point Compare
 * @blockDescription Performs floating-point comparison operations on two values from the stack. Returns a boolean flag.
 *
 * @param {field_dropdown} fp_math_compare - The comparison operation to perform
 *   @options ["f=", "f<>", "f>=", "f>", "f<=", "f<", "if", "then", "else"]
 *   @default "f="
 *
 * @example
 * // Compare if two floating point values are equal
 * f=
 */

export const blockType = 'fp_math_comp';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'fp_math_compare',
			options: [
				['FP are equal f=', 'f= '],
				['FP are not equal f<>', 'f<> '],
				['FP greater than of equal f>=', 'f>= '],
				['FP greater than f>', 'f> '],
				['FP less than or equal f<=', 'f<= '],
				['FP less than f<', 'f< '],
				['if', 'if '],
				['then', 'then '],
				['else', 'else '],
			],
			type: 'field_dropdown',
		},
		{
			name: 'mc1',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.MATH.block,
	helpUrl: '',
	message0: 'Floating Point Compare: %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_fp_math_comp = block.getFieldValue('fp_math_compare');
	var code = `${dropdown_fp_math_comp}`;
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
