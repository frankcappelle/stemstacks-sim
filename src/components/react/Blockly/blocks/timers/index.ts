import { Timer } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as ms_delay_blockID,
	blockJsonDefinition as ms_delay_blockJsonDefinition,
} from '../timers/ms-delay';

import { blockType as get_ms_ticks_blockID } from '../timers/get-ms-ticks';
import { blockType as get_us_ticks_blockID } from '../timers/get-us-ticks';


// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [ms_delay_blockJsonDefinition];

export const NEW_TIMERS_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.PRINT.category,
	color: COLOR_MAP.PRINT.block,
	contents: [
		{
			kind: 'block',
			type: ms_delay_blockID,
		},
		{
			kind: 'block',
			type: get_ms_ticks_blockID,
		},
		{
			kind: 'block',
			type: get_us_ticks_blockID,
		},
	],
	icon: Timer,
	kind: 'category',
	name: 'Time&\nTimers',
	visible: true,
};
