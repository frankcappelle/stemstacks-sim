import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as get_radar_blockID,
	blockJsonDefinition as get_radar_blockJsonDefinition,
} from './get-radar';
import {
	blockType as set_radar_blockID,
	blockJsonDefinition as set_radar_blockJsonDefinition,
} from './set-radar';

export const categoryBlocks = [get_radar_blockJsonDefinition, set_radar_blockJsonDefinition];

export const blockIDs = [get_radar_blockID, set_radar_blockID];
export const GADGET_NAME = PORT_NAMES.RADAR;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
