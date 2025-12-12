import { type Block, Blocks, type CodeGenerator } from 'blockly';
import { type JavascriptGenerator, javascriptGenerator } from 'blockly/javascript';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Block Template
 * @blockDescription Template/example block showing normal and multiline input fields. Used as a reference for creating new blocks.
 *
 * @param {field_input} block_x - Example normal text input
 *   @default "example_name"
 *
 * @param {field_multilinetext} block_y - Example multiline text input
 *   @default "example_name"
 *
 * @example
 * // Template block output
 * x = example_name
 */

export const blockType = 'block';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'block_x',
			text: 'example_name',
			type: 'field_input',
		},
		{
			name: 'x',
			type: 'input_dummy',
		},
		{
			name: 'block_y',
			text: 'example_name',
			type: 'field_multilinetext',
		},
		{
			name: 'y',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.SETUP.block,
	helpUrl: '',
	message0: 'Normal Input : %1 %2  Multiline Input : %3 %4',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Block Name Tooltip Text',
	type: 'block',
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_block_x = block.getFieldValue('block_x');

	const code = `x = ${text_block_x} `;
	return code;
};

javascriptGenerator.forBlock[blockType] = (block: Block, _generator: JavascriptGenerator) => {
	const text_block_x = block.getFieldValue('block_x');

	const code = `x = ${text_block_x} `;
	return code;
};

canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const _text_block_x = block.getFieldValue('block_x');

	const code = `{command: "", args: []} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
