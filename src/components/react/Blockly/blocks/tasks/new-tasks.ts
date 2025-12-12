import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName New Task
 * @blockDescription Creates a looping task that runs repeatedly at a specified interval. Useful for background operations.
 *
 * @param {field_input} new_task_name - Name for the new task
 *   @default "NewTask"
 *
 * @param {input_statement} task - The statements to execute in each iteration
 *
 * @param {field_number} INTERVAL - Time in milliseconds between each iteration
 *   @min 50
 *   @default 1000
 *
 * @example
 * // Create a task that loops every 1000ms
 * : _NewTask Begin do_something 1000 ms Again ;
 */

export const blockType = 'new_task';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'new_task_name',
			text: 'NewTask',
			type: 'field_input',
		},
		{
			name: 'LABEL_BEGIN',
			type: 'input_dummy',
		},
		{
			name: 'LABEL',
			type: 'input_dummy',
		},
		{
			name: 'task',
			type: 'input_statement',
		},
		{
			name: 'LABEL_AGAIN',
			type: 'input_dummy',
		},
		{
			min: 50,
			name: 'INTERVAL',
			type: 'field_number',
			value: 1000,
		},
		{
			name: 'REPEAT',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: ' New Task : %1  %2 Begin%3  %4 Again ;  %5Task Interval:%6  %7',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Task Name',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	const text_new_task = block.getFieldValue('new_task_name');
	const text_interval = block.getFieldValue('INTERVAL');
	const statements_container = generator.statementToCode(block, 'task');
	const code = ` : _${text_new_task.replace(/ /g, '_')} Begin ${statements_container.replace(/ /, '')} ${text_interval} ms Again ; \n`;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
