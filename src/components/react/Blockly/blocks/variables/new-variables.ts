import { type Block, Blocks } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'new_variable';

export const blockJsonDefinition = {
	args0: [
		{
			
			name: 'new_variable_name',
			text: 'NewVariable',
			type: 'field_input',
		},

		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'VALUE',
			type: 'field_number',
			value: 0,
		},
	],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: 'Create Variable %1 %2 Set Start Value to: %3 ',
	previousStatement: ['dictionary','setup'],
	nextStatement: ['dictionary','setup'],
	tooltip: 'Variable Name',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block) => {
	const text_new_variable = block.getFieldValue('new_variable_name');
	const num_value = block.getFieldValue('VALUE');
	const code = ` ${num_value} value _${text_new_variable.replace(/ /g, '_')} `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
