import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Open File
 * @blockDescription Opens an existing file on the SD card with the specified access mode.
 *
 * @param {field_input} FILENAME - Name of the file to open
 *   @default "test.csv"
 *
 * @param {field_dropdown} mode - File access mode
 *   @options ["Write Only", "Read Only", "Read & Write", "Binary"]
 *   @default "Write Only"
 *
 * @example
 * // Open an existing CSV file in read-only mode
 * mountsd 0 value _current_file s" test.csv" r/o open-file DROP to _current_file
 */

export const blockType = 'open_file';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'FILENAME',
			text: 'test.csv',
			type: 'field_input',
		},
		{
			name: 'mode',
			options: [
				['Write Only', 'w/o'],
				['Read Only', 'r/o'],
				['Read & Write', 'r/w'],
				['Binary', 'bin'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.PRINT.block,
	helpUrl: '',
	message0: 'Open File: %1 Mode: %2 %3',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	var code = ` `;
	code = `mountsd 0 value _current_file s" ${block.getFieldValue('FILENAME')}"  ${block.getFieldValue('mode')} open-file DROP to _current_file `;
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
