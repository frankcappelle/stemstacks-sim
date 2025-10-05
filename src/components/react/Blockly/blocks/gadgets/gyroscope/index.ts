import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as gyroscope_blockID,
	blockJsonDefinition as gyroscope_blockJsonDefinition,
} from './gyroscope';

export const categoryBlocks = [gyroscope_blockJsonDefinition];

export const blockIDs = [gyroscope_blockID];

export const GADGET_NAME = PORT_NAMES.GYROSCOPE;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
