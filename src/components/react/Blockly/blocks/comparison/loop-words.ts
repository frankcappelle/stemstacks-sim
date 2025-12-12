import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Loop Words
 * @blockDescription Provides individual loop control keywords for building custom loop structures. Includes counted loop (Do/Loop), conditional loop (Begin/Until), and loop index words (I/J/K).
 *
 * @param {field_dropdown} loop_words - The loop keyword to insert
 *   @options ["Do", "Loop", "Begin", "Until", "I", "J", "K"]
 *   @default "Do"
 *
 * @example
 * // Insert the Do keyword to start a counted loop
 * Do
 */

export const blockType = 'loops';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'loop_words',
			options: [
				['Start Counted Loop: Do', 'Do '],
				['End Counted Loop: Loop', 'Loop '],
				['Start Conditional Loop: Begin', 'Begin '],
				['End Conditional Loop: Until', 'Until '],
				['Nested (First Level): I', 'I '],
				['Nested (First Level): J', 'J '],
				['Nested (First Level): K', 'K '],
			],
			type: 'field_dropdown',
		},
		{
			name: 'lw1',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.COMPARISON.block,
	helpUrl: '',
	message0: 'Loop:  %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_loop_words = block.getFieldValue('loop_words');
	var code = `${dropdown_loop_words}`;
	return code;
};

canvasGenerator.forBlock[blockType] = (_block: Block, _generator: CodeGenerator) => {
	// Generate properly formatted individual JSON command strings
	const code = '';
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
