import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'new_task';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'new_task_name',
			text: 'NewTask',
			type: 'field_input',
		},
    {
      "type": "input_dummy",
      "name": "LABEL_BEGIN"
    },
	 {
      "type": "input_dummy",
      "name": "LABEL"
    },
    {
      "type": "input_statement",
      "name": "task"
    },
    {
      "type": "input_dummy",
      "name": "LABEL_AGAIN"
    },
    {
      "type": "field_number",
      "name": "INTERVAL",
      "value": 1000,
      "min": 50
    },
    {
      "type": "input_dummy",
      "name": "REPEAT"
    }
  ],
  colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: ' New Task : %1  %2 Begin%3  %4 Again ;  %5Task Interval:%6 %7',
	nextStatement: null,
	previousStatement: null,
	tooltip: 'Task Name',
	type: blockType,
};


forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	const text_new_task = block.getFieldValue('new_task_name');
	const text_interval = block.getFieldValue('INTERVAL');
	const statements_container = generator.statementToCode(block, 'task');
	const code = `: _${text_new_task.replace(/ /g, '_')} Begin ${statements_container.replace(/ /, '')} ${text_interval} ms Again ;\n`;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
