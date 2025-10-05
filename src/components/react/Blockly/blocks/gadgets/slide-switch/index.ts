import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as slide_switch_blockID,
	blockJsonDefinition as slide_switch_blockJsonDefinition,
} from './slide-switch';

export const categoryBlocks = [slide_switch_blockJsonDefinition];

export const blockIDs = [slide_switch_blockID];

export const GADGET_NAME = PORT_NAMES.SLIDE_SWITCH;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
