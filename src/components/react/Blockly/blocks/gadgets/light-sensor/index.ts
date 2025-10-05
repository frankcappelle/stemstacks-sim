import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as light_sensor_blockID,
	blockJsonDefinition as light_sensor_blockJsonDefinition,
} from './light-sensor';

export const categoryBlocks = [light_sensor_blockJsonDefinition];

export const blockIDs = [light_sensor_blockID];

export const GADGET_NAME = PORT_NAMES.LIGHT_LEVEL;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
