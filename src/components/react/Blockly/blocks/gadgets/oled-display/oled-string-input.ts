import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

/**
 * @blockName OLED String Input
 * @blockDescription Provides a string value for OLED display operations.
 *
 * @param {field_input} STRING - The string content
 *   @default "Hello"
 *
 * @example
 * // String literal "Hello"
 * z" Hello"
 */

export const blockType = 'oled_string_input';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'STRING',
			text: 'Hello',
			type: 'field_input',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '	/help?search=oled%20string%20input%20function',
	inputsInline: false,
	message0: 'String Input:%1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '	Input a string to be used with the OLED display.',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const code = ` z" ${block.getFieldValue('STRING')}" `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
