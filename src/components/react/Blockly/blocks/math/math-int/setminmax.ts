import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Set Min Max
 * @blockDescription Sets minimum and maximum boundary values for constraining input ranges.
 *
 * @param {field_number} min - The minimum value
 *   @default 0
 *
 * @param {field_number} max - The maximum value
 *   @default 100
 *
 * @example
 * // Set range from 0 to 100
 * 0 100 setMinMax
 */

export const blockType = 'set_min_max';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'min',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'max',
			type: 'field_number',
			value: 100,
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.MATH.block,
	helpUrl: '',
	message0: 'Set Min:  %1 Set Max:  %2 %3',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const mumber_min = block.getFieldValue('min');
	const mumber_max = block.getFieldValue('max');
	var code = `${mumber_min} ${mumber_max} setMinMax `;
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
