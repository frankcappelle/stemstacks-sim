import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Logic Words
 * @blockDescription Provides logical operations for combining or manipulating boolean values on the stack.
 *
 * @param {field_dropdown} logic_words - The logical operation to perform
 *   @options ["Logical and", "Logical or", "Logical not", "Logical xor"]
 *   @default "Logical and"
 *
 * @example
 * // Perform logical AND on two values
 * and
 */

export const blockType = 'logic_words';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'logic_words',
			options: [
				['Logical and', 'and '],
				['Logical or', 'or '],
				['Logical not', 'not '],
				['Logical xor', 'xor '],
			],
			type: 'field_dropdown',
		},
		{
			name: 'lw1',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.LOGIC.block,
	helpUrl: '',
	message0: 'Logic:  %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_logic_words = block.getFieldValue('logic_words');
	var code = `${dropdown_logic_words}`;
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
