import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Get Millisecond Ticks
 * @blockDescription Gets the current system time in milliseconds. Useful for timing operations and creating delays.
 *
 * @example
 * // Get current millisecond tick count
 * MS-Ticks
 */

export const blockType = 'get_ms_ticks';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: 'Get Millisecond Ticks %1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (_block: Block, _generator: CodeGenerator) => {
	const code = ` MS-Ticks `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
