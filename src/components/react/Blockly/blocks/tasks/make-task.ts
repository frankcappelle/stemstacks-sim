import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Make Task
 * @blockDescription Creates a reusable task/function definition that can be called from elsewhere in the program.
 *
 * @param {field_input} new_task_name - Name for the new task
 *   @default "NewTask"
 *
 * @param {input_statement} TASK - The statements that make up the task body
 *
 * @example
 * // Define a task named "blink"
 * : _blink led_on 500 ms led_off 500 ms ;
 */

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
