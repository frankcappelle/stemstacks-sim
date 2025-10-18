import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as push_button_blockID,
	blockJsonDefinition as push_button_blockJsonDefinition,
} from './push-button';
import {
	blockType as push_button_pushed_blockID,
	blockJsonDefinition as push_button_pushed_blockJsonDefinition,
} from './push-button-pushed';
import {
	blockType as wait_for_High_function_blockID,
	blockJsonDefinition as wait_for_High_function_blockJsonDefinition,
} from './wait-for-high';
import {
	blockType as wait_for_Low_function_blockID,
	blockJsonDefinition as wait_for_Low_function_blockJsonDefinition,
} from './wait-for-Low';

export const categoryBlocks = [
	push_button_blockJsonDefinition,
	push_button_pushed_blockJsonDefinition,
	wait_for_Low_function_blockJsonDefinition,
	wait_for_High_function_blockJsonDefinition,
];

export const blockIDs = [
	push_button_blockID,
	push_button_pushed_blockID,
	wait_for_Low_function_blockID,
	wait_for_High_function_blockID,
];

export const GADGET_NAME = PORT_NAMES.PUSH_BUTTON;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
