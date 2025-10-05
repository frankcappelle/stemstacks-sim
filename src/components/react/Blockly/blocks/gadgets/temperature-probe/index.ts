import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as temperature_probe_blockID,
	blockJsonDefinition as temperature_probe_blockJsonDefinition,
} from './temperature-probe';

export const categoryBlocks = [temperature_probe_blockJsonDefinition];

export const blockIDs = [temperature_probe_blockID];

export const GADGET_NAME = PORT_NAMES.TEMPERATURE;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
