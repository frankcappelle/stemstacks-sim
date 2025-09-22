import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as preset_count_blockID,
	blockJsonDefinition as preset_count_blockJsonDefinition,
} from './preset-count';
import {
	blockType as re_button_blockID,
	blockJsonDefinition as re_button_blockJsonDefinition,
} from './re-button';
import {
	blockType as re_min_max_blockID,
	blockJsonDefinition as re_min_max_blockJsonDefinition,
} from './re-min-max';
import {
	blockType as store_re_value_blockID,
	blockJsonDefinition as store_re_value_blockJsonDefinition,
} from './re-store-revlaue';
import {
	blockType as rotary_encoder_blockID,
	blockJsonDefinition as rotary_encoder_blockJsonDefinition,
} from './rotary-encoder';

export const categoryBlocks = [
	rotary_encoder_blockJsonDefinition,
	preset_count_blockJsonDefinition,
	re_min_max_blockJsonDefinition,
	store_re_value_blockJsonDefinition,
	re_button_blockJsonDefinition,
];

export const blockIDs = [
	rotary_encoder_blockID,
	preset_count_blockID,
	re_min_max_blockID,
	store_re_value_blockID,
	re_button_blockID,
];

export const GADGET_NAME = PORT_NAMES.ROTARY_ENCODER;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
