import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { TEXT_BOX_IMAGE } from './_images';

export const blockType = 'text_box';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'NAME',
			type: 'input_dummy',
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
	message0: 'Text Box %1 Ypos: %2%3 %4',
	nextStatement: null,
	previousStatement: null,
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
