import { NotebookPen } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import { blockType as create_file_blockID } from './create-file';
import { blockType as write_num_file_blockID } from './write-num-file';

export const FILE_OPS_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.MATH.category,
	color: COLOR_MAP.MATH.block,
	contents: [
		{
			kind: 'block',
			type: create_file_blockID,
		},
		{
			kind: 'block',
			type: write_num_file_blockID,
		},
	],
	icon: NotebookPen,
	kind: 'category',
	name: 'File Ops',
	visible: true,
};
