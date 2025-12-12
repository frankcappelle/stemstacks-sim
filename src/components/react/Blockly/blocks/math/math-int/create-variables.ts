import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Create Variable (Math)
 * @blockDescription Creates a new variable with a name and initial value for use in math operations.
 *
 * @param {field_input} var - Name of the variable
 *   @default "new_variable"
 *
 * @param {field_number} var_value - Initial value for the variable
 *   @default 0
 *
 * @example
 * // Create variable "counter" with value 0
 * 0 value counter
 */

export const blockType = 'create_variables';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'var',
			text: 'new_variable',
			type: 'field_input',
		},
		{
			name: 'var_value',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.MATH.block,
	helpUrl: '',
	message0: 'Variable Name: %1 Initial Value: %2 %3',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const var_name = block.getFieldValue('var');
	const var_value = block.getFieldValue('var_value');
	const code = `${var_value} value ${var_name}\n`;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
