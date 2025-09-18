import { GitCompareArrows } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as begin_until_BlockID,
	blockJsonDefinition as begin_until_blockJsonDefinition,
} from './begin-until';
import {
	blockType as do_loop_BlockID,
	blockJsonDefinition as do_loop_blockJsonDefinition,
} from './do-loop';
import {
	blockType as if_else_then_BlockID,
	blockJsonDefinition as if_else_then_blockJsonDefinition,
} from './if-else-then';
import {
	blockType as if_then_BlockID,
	blockJsonDefinition as if_then_blockJsonDefinition,
} from './if-then';
import {
	blockType as loop_index_BlockID,
	blockJsonDefinition as loop_index_blockJsonDefinition,
} from './loop-index';
import {
	blockType as loop_words_BlockID,
	blockJsonDefinition as loop_words_blockJsonDefinition,
} from './loop-words';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [
	begin_until_blockJsonDefinition,
	do_loop_blockJsonDefinition,
	if_else_then_blockJsonDefinition,
	if_then_blockJsonDefinition,
	loop_index_blockJsonDefinition,
	loop_words_blockJsonDefinition,
];

export const COMPARISON_FUNCTION_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.COMPARISON.category,
	color: COLOR_MAP.COMPARISON.block,
	contents: [
		{
			kind: 'block',
			type: do_loop_BlockID,
		},
		{
			kind: 'block',
			type: loop_index_BlockID,
		},
		{
			kind: 'block',
			type: begin_until_BlockID,
		},
		{
			kind: 'block',
			type: if_else_then_BlockID,
		},
		{
			kind: 'block',
			type: if_then_BlockID,
		},
		{
			kind: 'block',
			type: loop_words_BlockID,
		},
	],
	icon: GitCompareArrows,
	kind: 'category',
	name: 'Control Words',
	visible: true,
};
