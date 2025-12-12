import { type Block, Blocks } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Create String Variable
 * @blockDescription Creates a new string variable with an initial text value.
 *
 * @param {field_input} my_string - Initial text value for the string
 *   @default "Text String..."
 *
 * @param {field_input} new_string_variable_name - Name for the new string variable
 *   @default "StringName"
 *
 * @example
 * // Create a string variable named "greeting"
 * s" Hello" string $greeting
 */

export const blockType = 'new_string_variable';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'my_string',
			text: 'Text String...',
			type: 'field_input',
		},
		{
			name: 'new_string_variable_name',
			text: 'StringName',
			type: 'field_input',
		},
	],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: 'Create String: %1 To Variable: %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Variable Name',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block) => {
	const text_new_variable = block.getFieldValue('new_string_variable_name');
	const string_value = block.getFieldValue('my_string');
	const code = ` s" ${string_value}" string $${text_new_variable.replace(/ /g, '_')} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
