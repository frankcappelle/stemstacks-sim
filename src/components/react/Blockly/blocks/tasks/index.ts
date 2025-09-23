import { BookOpenText } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { blockType as my_new_task_blockID } from './my-tasks';
import { blockType as new_task_blockID } from './new-tasks';
import { blockType as make_task_blockID } from './make-task';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [];

export const NEW_TASKS_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.WORDS.category,
	color: COLOR_MAP.WORDS.block,
	contents: [
		{  
			kind: 'block',
			type: make_task_blockID,
		},
		{
			kind: 'block',
			type: new_task_blockID,
		},
		{
			kind: 'block',
			type: my_new_task_blockID,
		},	
	],
	icon: BookOpenText,
	kind: 'category',
	name: 'Defining Tasks',
	visible: true,
};
