import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Math Compare
 * @blockDescription Performs integer comparison operations on two values (n1 n2) from the stack. Returns a boolean flag.
 *
 * @param {field_dropdown} mathcompare - The comparison operation to perform
 *   @options ["=", "<>", ">=", ">", "<=", "<"]
 *   @default "="
 *
 * @example
 * \ Check if Equal
 * 5 5 = . ( -1 / true )
 *
 * \ Check if Greater Than
 * 10 5 > . ( -1 / true )
 *
 * \ Check if Less Than
 * 5 10 < . ( -1 / true )
 */

export const blockType = 'math_compare';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'mathcompare',
			options: [
				['( n1 n2 -- f ) =', '= '],
				['are not equal <> ', '<> '],
				['greater than or equal >= ', '>= '],
				['greater than >', '> '],
				['less than or equal <= ', '<= '],
				['less than <', '< '],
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
	message0: 'Math Compare:  %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_mathcompare = block.getFieldValue('mathcompare');
	var code = `${dropdown_mathcompare} `;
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
