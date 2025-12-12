import type { Block } from 'blockly';
import { Blocks, type CodeGenerator, FieldDropdown } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { blockType as new_task_blockID } from '@forth-blockly/blocks/tasks/new-tasks';

import { $functionWorkspaceRef } from '@forth-state';

/**
 * @blockName My Tasks
 * @blockDescription Starts a previously defined task as a concurrent process. Tasks run in parallel with the main program.
 *
 * @param {field_dropdown} my_new_task - Dynamic dropdown of available tasks defined in the workspace
 *
 * @example
 * // Start the task named "blink" as a concurrent process
 * tasks ' _blink 100 100 task task_blink task_blink start-task
 */

export const blockType = 'my_tasks';

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: '',
	nextStatement: ['any', 'setup', 'loop'],
	previousStatement: ['any', 'setup', 'loop'],
	tooltip: 'Select a task',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_task = block.getFieldValue('my_new_task');

	if (dropdown_task !== '') {
		return ` tasks ' ${dropdown_task.replace(/ /g, '_')} 100 100 task task${dropdown_task.replace(/ /g, '_')} task${dropdown_task.replace(/ /g, '_')} start-task `;
	} else {
		return '';
	}
};

Blocks[blockType] = {
	generateOptions: () => {
		const blocksNAME = [['', '']];
		const functionWorkspace = $functionWorkspaceRef.get();

		if (!functionWorkspace) return blocksNAME;

		// Get all relevant block types in one go
		const blockTypes = [new_task_blockID];

		// Process each block type
		blockTypes.forEach((blockType) => {
			const blocks = functionWorkspace.getBlocksByType(blockType);

			blocks.forEach((block: Block) => {
				const name = block.getFieldValue('new_task_name');
				if (name) {
					blocksNAME.push([name, `_${name}`]);
				}
			});
		});

		return blocksNAME;
	},

	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.appendDummyInput()
			.appendField('My Tasks: ')
			.appendField(new FieldDropdown(this.generateOptions), 'my_new_task');
	},
};
