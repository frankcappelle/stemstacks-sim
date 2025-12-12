import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Loop Index
 * @blockDescription Gets the current loop index value. Use I for the innermost loop, J for the next outer loop, and K for the outermost loop in nested loops.
 *
 * @param {field_dropdown} index - The loop index to retrieve
 *   @options ["I", "J", "K"]
 *   @default "I"
 *
 * @example
 * // Get the current index value of the innermost loop
 * I
 */

export const blockType = 'loop_index';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'index',
			options: [
				['I', 'I'],
				['J', 'J'],
				['K', 'K'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.COMPARISON.block,
	helpUrl: '',
	message0: 'Index:  %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	var code = `${block.getFieldValue('index')} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
