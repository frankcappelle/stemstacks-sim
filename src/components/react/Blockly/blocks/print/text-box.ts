import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { TEXT_BOX_IMAGE } from './_images';

/**
 * @blockName Text Box
 * @blockDescription Creates a text box widget at the specified position for displaying text content.
 *
 * @param {field_input} printtext - The text content to display in the box
 *   @default "Ola"
 *
 * @param {field_number} Xpos - X position of the text box
 *   @range 0-315
 *   @default 0
 *
 * @param {field_number} Ypos - Y position of the text box
 *   @range 0-315
 *   @default 0
 *
 * @example
 * // Create text box with "Hello" at position (10, 20)
 * {Hello,10,20}
 */

export const blockType = 'text_box';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'printtext',
			text: 'Ola',
			type: 'field_input',
		},
		{
			max: 315,
			min: 0,
			name: 'Xpos',
			type: 'field_number',
			value: 0,
		},
		{
			max: 315,
			min: 0,
			name: 'Ypos',
			type: 'field_number',
			value: 0,
		},
		{
			alt: '*',
			flipRtl: 'FALSE',
			height: 32,
			src: TEXT_BOX_IMAGE.base64,
			type: 'field_image',
			width: 64,
		},
		{
			name: 'text_box_name',
			type: 'input_end_row',
		},
	],
	colour: COLOR_MAP.PRINT.block,
	helpUrl: '',
	message0: 'Text Box %1 Xpos: %2 Ypos:%3 %4 %5',
	nextStatement: [null],
	previousStatement: [null],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const number_xpos = block.getFieldValue('Xpos');
	const number_ypos = block.getFieldValue('Ypos');
	const text_printtext = block.getFieldValue('printtext');

	var code = `{${text_printtext},${number_xpos},${number_ypos}}`;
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
