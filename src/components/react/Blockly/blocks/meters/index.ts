import { Gauge } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as analogMeterBlockID,
	blockJsonDefinition as analogMeterblockJsonDefinition,
} from './analog-meter';
import {
	blockType as gyroScreenBlockID,
	blockJsonDefinition as gyroScreenblockJsonDefinition,
} from './gyro-screen';
import {
	blockType as radarScreenBlockID,
	blockJsonDefinition as radarScreenblockJsonDefinition,
} from './radar-screen';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [
	analogMeterblockJsonDefinition,
	radarScreenblockJsonDefinition,
	gyroScreenblockJsonDefinition,
];

export const METER_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.METER.category,
	color: COLOR_MAP.METER.block,
	contents: [
		{
			kind: 'block',
			type: analogMeterBlockID,
		},
		{
			kind: 'block',
			type: radarScreenBlockID,
		},
		{
			kind: 'block',
			type: gyroScreenBlockID,
		},
	],
	icon: Gauge,
	kind: 'category',
	name: 'Display Widgets',
	visible: true,
};
