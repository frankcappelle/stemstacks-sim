import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as bit_grid_blockID,
	blockJsonDefinition as bit_grid_blockJsonDefinition,
} from './bit-grid';
import {
	blockType as bit_grid_led_array_blockID,
	blockJsonDefinition as bit_grid_led_array_blockJsonDefinition,
} from './bit-grid-led-array';
import {
	blockType as led_array_blockID,
	blockJsonDefinition as led_array_blockJsonDefinition,
} from './led-array';

export const categoryBlocks = [
	bit_grid_blockJsonDefinition,
	led_array_blockJsonDefinition,
	bit_grid_led_array_blockJsonDefinition,
];

export const blockIDs = [bit_grid_blockID, led_array_blockID, bit_grid_led_array_blockID];

export const GADGET_NAME = PORT_NAMES.LED_BANK;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
