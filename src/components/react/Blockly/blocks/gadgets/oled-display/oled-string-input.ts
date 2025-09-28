import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'oled_cls_function';

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'STRING',
			text: 'Hello',
			type: 'field_input',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'OString Input:%1',
	nextStatement: null,
	previousStatement: null,
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const code = ` z" ${block.getFieldValue('STRING')} " `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
