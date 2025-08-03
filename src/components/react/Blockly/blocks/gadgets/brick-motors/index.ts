import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as brick_motors_blockID,
	blockJsonDefinition as brick_motors_blockJsonDefinition,
} from './brick-motors';

export const categoryBlocks = [brick_motors_blockJsonDefinition];

export const blockIDs = [brick_motors_blockID];

export const GADGET_NAME = PORT_NAMES.BRICK_MOTOR;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
