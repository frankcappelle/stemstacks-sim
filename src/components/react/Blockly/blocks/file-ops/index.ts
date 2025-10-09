import { NotebookPen } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as create_file_blockID,
	blockJsonDefinition as create_file_blockJsonDefinition,
} from './create-file';

import {
	blockType as open_file_blockID,
	blockJsonDefinition as open_file_blockJsonDefinition,
} from './open-file';

import {
	blockType as write_num_file_blockID,
	blockJsonDefinition as write_num_file_blockJsonDefinition,
} from './write-num-file';

import {
	blockType as close_file_blockID,
	blockJsonDefinition as close_file_blockJsonDefinition,
} from './close-file';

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
			type: open_file_blockID,
		},
		{
			kind: 'block',
			type: write_num_file_blockID,
		},
		{
			kind: 'block',
			type: close_file_blockID,
		},
	],
	icon: NotebookPen,
	kind: 'category',
	name: 'File Ops',
	visible: true,
};