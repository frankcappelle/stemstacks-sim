import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Manual Code Entry
 * @blockDescription Allows entering raw Forth code directly. Use for advanced operations not covered by standard blocks.
 *
 * @param {field_multilinetext} my_code - The raw Forth code to execute
 *   @default "nop"
 *
 * @example
 * // Enter raw Forth code
 * nop
 */

export const blockType = 'manual_entry';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'my_code',
			text: 'nop',
			type: 'field_multilinetext',
		},
	],
	colour: COLOR_MAP.METER.block,
	helpUrl: '',
	message0: 'Manual Code Entry:%1',
	nextStatement: ['dictionary', 'setup', 'any'],
	previousStatement: ['dictionary', 'setup', 'any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_my_code = block.getFieldValue('my_code');
	const code = `${text_my_code} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
