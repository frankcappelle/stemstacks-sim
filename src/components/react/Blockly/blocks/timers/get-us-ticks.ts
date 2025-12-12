import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Get Microsecond Ticks
 * @blockDescription Gets the current system time in microseconds. Useful for high-precision timing.
 *
 * @example
 * // Get current microsecond tick count
 * US-Ticks
 */

export const blockType = 'get_us_ticks';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: 'Get Microsecond Ticks %1',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (_block: Block, _generator: CodeGenerator) => {
	const code = `US-Ticks `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
