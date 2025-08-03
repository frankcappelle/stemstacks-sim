import { Gauge } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as analogMeterBlockID,
	blockJsonDefinition as analogMeterblockJsonDefinition,
} from './analog-meter';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [analogMeterblockJsonDefinition];

export const METER_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.METER.category,
	color: COLOR_MAP.METER.block,
	contents: [
		{
			kind: 'block',
			type: analogMeterBlockID,
		},
	],
	icon: Gauge,
	kind: 'category',
	name: 'Meters',
	visible: true,
};
