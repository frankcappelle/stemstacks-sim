import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Get Variable Value (Math)
 * @blockDescription Retrieves the value from a named variable and pushes it onto the stack.
 *
 * @param {field_input} var_name - Name of the variable to read
 *   @default "new_variable"
 *
 * @example
 * // Get value from variable "counter"
 * counter
 */

export const blockType = 'math_int_get_variable';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'var_name',
			text: 'new_variable',
			type: 'field_input',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.MATH.block,
	helpUrl: '',
	message0: 'Get Value from Variable:  %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const var_name = block.getFieldValue('var_name');
	//const var_value = block.getFieldValue('var_value');
	const code = `${var_name} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
