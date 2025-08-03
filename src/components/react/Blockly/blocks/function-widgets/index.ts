import { Component } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as get_widget_words_dropdown_blockID,
	blockJsonDefinition as get_widget_words_dropdown_blockJsonDefinition,
} from './from-widget-dropdown';
import {
	blockType as set_widget_words_dropdown_blockID,
	blockJsonDefinition as set_widget_words_dropdown_blockJsonDefinition,
} from './to-widget-dropdown';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [
	get_widget_words_dropdown_blockJsonDefinition,
	set_widget_words_dropdown_blockJsonDefinition,
];

export const WIDGET_FUNCTION_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.WIDGET.category,
	color: COLOR_MAP.WIDGET.block,
	contents: [
		{
			kind: 'block',
			type: get_widget_words_dropdown_blockID,
		},
		{
			kind: 'block',
			type: set_widget_words_dropdown_blockID,
		},
	],
	icon: Component,
	kind: 'category',
	name: 'Widgets',
	visible: true,
};
