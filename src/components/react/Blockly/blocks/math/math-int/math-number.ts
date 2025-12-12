import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Math Number
 * @blockDescription Pushes a numeric value onto the stack for use in calculations.
 *
 * @param {field_number} get_number - The number value to push to stack
 *   @default 0
 *
 * @example
 * // Push number 42 to stack
 * 42
 */

export const blockType = 'math_number';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'get_number',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'number',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.MATH.block,
	helpUrl: '',
	message0: 'number:  %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_get_number = block.getFieldValue('get_number');
	var code = `${dropdown_get_number} `;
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
