import { Gauge } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import {
	blockType as analogMeterBlockID,
	blockJsonDefinition as analogMeterblockJsonDefinition,
} from './analog-meter';
import {
	blockType as horizontalSlideBlockID,
	blockJsonDefinition as horizontalSlideblockJsonDefinition,
} from './horizontal-slide';
import {
	blockType as radarScreenBlockID,
	blockJsonDefinition as radarScreenblockJsonDefinition,
} from './radar-screen';
import {
	blockType as slideswitchBlockID,
	blockJsonDefinition as slideswitchblockJsonDefinition,
} from './slide-switch';
import {
	blockType as verticleSlideBlockID,
	blockJsonDefinition as verticleSlideblockJsonDefinition,
} from './verticle-slide';

// If want to define separately through defineBlocksJsonArray
export const categoryBlocks = [
	analogMeterblockJsonDefinition,
	radarScreenblockJsonDefinition,
	slideswitchblockJsonDefinition,
	verticleSlideblockJsonDefinition,
	horizontalSlideblockJsonDefinition,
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
			type: slideswitchBlockID,
		},
		{
			kind: 'block',
			type: verticleSlideBlockID,
		},
		{
			kind: 'block',
			type: horizontalSlideBlockID,
		},
	],
	icon: Gauge,
	kind: 'category',
	name: 'Display Widgets',
	visible: true,
};
