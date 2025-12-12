import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Display Operations
 * @blockDescription Provides display configuration operations such as setting text padding for the TFT display.
 *
 * @param {field_dropdown} display_ops - The display operation to perform
 *   @options ["Set Text Padding"]
 *   @default "Set Text Padding"
 *
 * @param {field_input} padding - The padding value to set
 *   @default "20"
 *
 * @example
 * // Set text padding to 20 pixels
 * 20 setTextPadding
 */

export const blockType = 'display_ops';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'display_ops',
			options: [['Set Text Padding', 'setTextPadding ']],
			type: 'field_dropdown',
		},
		{
			name: 'padding',
			text: '20',
			type: 'field_input',
		},
	],
	colour: COLOR_MAP.PRINT.block,
	helpUrl: '',
	message0: '%1 to %2',
	nextStatement: ['dictionary', 'setup', 'any'],
	previousStatement: ['dictionary', 'setup', 'any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const display_word = block.getFieldValue('display_ops');
	const padding = block.getFieldValue('padding');
	var code = `${padding} ${display_word} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
