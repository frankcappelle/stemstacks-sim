import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'make_task';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'new_task_name',
			text: 'NewTask',
			type: 'field_input',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			check: ['any'],
			name: 'TASK',
			type: 'input_statement',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: ': Make Task %1 %2 %3 ; %4',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Task Name',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	const text_new_task = block.getFieldValue('new_task_name');
	const statements_container = generator.statementToCode(block, 'TASK');
	const code = `: _${text_new_task.replace(/ /g, '_')} ${statements_container.replace(/ /, '')} ;\n`;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
