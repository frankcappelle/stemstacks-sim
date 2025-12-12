import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Preview Gadgets
 * @blockDescription Controls whether gadgets/widgets are visible on the cube display. Toggle to show or hide interface elements.
 *
 * @param {field_checkbox} preview - Whether to show gadgets on cube
 *   @default TRUE
 *
 * @example
 * // Enable gadget preview on cube
 * flag_TRUE setPreviewGadgets
 */

export const blockType = 'preview_gadgets';

export const blockJsonDefinition = {
	args0: [
		{
			checked: 'TRUE',
			name: 'preview',
			type: 'field_checkbox',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.METER.block,
	helpUrl: '',
	message0: ' Show Gadget On Cube:  %1 %2',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const text_my_code = block.getFieldValue('preview');
	const code = `flag_${text_my_code} setPreviewGadgets `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
