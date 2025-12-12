import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName String Entry
 * @blockDescription Creates a string literal and pushes it to the stack.
 *
 * @param {field_input} my_string - The text content of the string
 *   @default "Text String..."
 *
 * @example
 * // Push a string to the stack
 * s" Hello World"
 */

export const blockType = 'string_entry';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'my_string',
			text: 'Text String...',
			type: 'field_input',
		},
	],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: 'String:%1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_my_string = block.getFieldValue('my_string');
	const code = `s" ${text_my_string}" `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
