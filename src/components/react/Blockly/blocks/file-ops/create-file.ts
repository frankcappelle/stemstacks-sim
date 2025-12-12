import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Create File
 * @blockDescription Creates a new file on the SD card with the specified name and access mode.
 *
 * @param {field_input} FILENAME - Name of the file to create
 *   @default "test.csv"
 *
 * @param {field_dropdown} mode - File access mode
 *   @options ["Write Only", "Read Only", "Read & Write", "Binary"]
 *   @default "Write Only"
 *
 * @example
 * // Create a new CSV file in write-only mode
 * mountsd 0 value _current_file s" test.csv" create-file w/o DROP to _current_file
 */

export const blockType = 'create_file';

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
	message0: 'Create File: %1 Mode: %2 %3',
	nextStatement: ['dictionary', 'setup'],
	previousStatement: ['dictionary', 'setup'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	var code = ` `;
	code = `mountsd 0 value _current_file s" ${block.getFieldValue('FILENAME')}" create-file ${block.getFieldValue('mode')} DROP to _current_file `;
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
