import { HardDrive } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import { blockType as create_file_blockID } from './create-file';
import { blockType as write_num_file_blockID } from './write-num-file';
import { blockType as close_file_blockID } from './close-file';
import { blockType as open_file_blockID } from './open-file';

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
		{
			kind: 'block',
			type: open_file_blockID,
		},
		{
			kind: 'block',
			type: close_file_blockID,
		},	
	],
	icon: HardDrive,
	kind: 'category',
	name: 'File Ops',
	visible: true,
};
