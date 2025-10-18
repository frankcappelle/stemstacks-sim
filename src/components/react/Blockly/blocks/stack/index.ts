import { Layers } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import { blockType as stack_ops_BlockID } from './stack-ops';
import { blockType as term_entry_BlockID } from './term-entry';
import { blockType as term_ops_BlockID } from './term-words';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [];

export const STACK_WORDS_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.WORDS.category,
	color: COLOR_MAP.WORDS.block,
	contents: [
		{
			kind: 'block',
			type: stack_ops_BlockID,
		},
		{
			kind: 'block',
			type: term_ops_BlockID,
		},
		{
			kind: 'block',
			type: term_entry_BlockID,
		},
	],
	icon: Layers,
	kind: 'category',
	name: 'Stack Words',
	visible: true,
};
