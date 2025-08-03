import { BookOpenText } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import { blockType as preview_gadgets_blockID } from '../gadget-settings/show-gadgets';
import { blockType as ms_delay_blockID } from './ms-delay';
import { blockType as my_code_blockID } from './my-code';
import { blockType as my_words_blockID } from './my-words';
import { blockType as new_word_blockID } from './new-word';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [];

export const NEW_WORDS_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.WORDS.category,
	color: COLOR_MAP.WORDS.block,
	contents: [
		{
			kind: 'block',
			type: my_words_blockID,
		},
		{
			kind: 'block',
			type: new_word_blockID,
		},
		{
			kind: 'block',
			type: my_code_blockID,
		},
		{
			kind: 'block',
			type: ms_delay_blockID,
		},
		{
			kind: 'block',
			type: preview_gadgets_blockID,
		},
	],
	icon: BookOpenText,
	kind: 'category',
	name: 'Defining Words',
	visible: true,
};
