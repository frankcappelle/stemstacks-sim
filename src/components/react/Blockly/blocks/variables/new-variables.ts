import { type Block, Blocks } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Create Variable
 * @blockDescription Creates a new numeric variable with a specified name and initial value.
 *
 * @param {field_input} new_variable_name - Name for the new variable
 *   @default "NewVariable"
 *
 * @param {field_number} VALUE - Initial value for the variable
 *   @default 0
 *
 * @example
 * // Create a variable named "counter" with initial value 0
 * 0 value _counter
 */

export const blockType = 'new_variable';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'new_variable_name',
			text: 'NewVariable',
			type: 'field_input',
		},

		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'VALUE',
			type: 'field_number',
			value: 0,
		},
	],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: 'Create Variable %1 %2 Set Start Value to: %3 ',
	nextStatement: ['dictionary', 'setup'],
	previousStatement: ['dictionary', 'setup'],
	tooltip: 'Variable Name',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block) => {
	const text_new_variable = block.getFieldValue('new_variable_name');
	const num_value = block.getFieldValue('VALUE');
	const code = ` ${num_value} value _${text_new_variable.replace(/ /g, '_')} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
