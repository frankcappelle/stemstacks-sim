import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as dc_motors_blockID,
	blockJsonDefinition as dc_motors_blockJsonDefinition,
} from './dc-motors';

export const categoryBlocks = [dc_motors_blockJsonDefinition];

export const blockIDs = [dc_motors_blockID];

export const GADGET_NAME = PORT_NAMES.DC_MOTOR;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
