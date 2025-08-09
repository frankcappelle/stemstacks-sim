import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as radar_blockID,
	blockJsonDefinition as radar_blockJsonDefinition,
} from './radar';

export const categoryBlocks = [radar_blockJsonDefinition];

export const blockIDs = [radar_blockID];

export const GADGET_NAME = PORT_NAMES.RADAR;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
