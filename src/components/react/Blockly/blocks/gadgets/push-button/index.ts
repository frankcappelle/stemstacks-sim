import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as push_button_blockID,
	blockJsonDefinition as push_button_blockJsonDefinition,
} from './push-button';
import {
	blockType as push_button_pushed_blockID,
	blockJsonDefinition as push_button_pushed_blockJsonDefinition,
} from './push-button-pushed';

export const categoryBlocks = [
	push_button_blockJsonDefinition,
	push_button_pushed_blockJsonDefinition,
];

export const blockIDs = [push_button_blockID, push_button_pushed_blockID];

export const GADGET_NAME = PORT_NAMES.PUSH_BUTTON;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
