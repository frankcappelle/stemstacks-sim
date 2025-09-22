import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as moisture_blockID,
	blockJsonDefinition as moisture_blockJsonDefinition,
} from './moisture-sensor';

export const categoryBlocks = [moisture_blockJsonDefinition];

export const blockIDs = [moisture_blockID];

export const GADGET_NAME = PORT_NAMES.MOISTURE;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
