import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as rfid_read_blockID,
	blockJsonDefinition as rfid_read_blockJsonDefinition,
} from './rfid-read';
import {
	blockType as rfid_select_blockID,
	blockJsonDefinition as rfid_select_blockJsonDefinition,
} from './rfid-select';

export const categoryBlocks = [rfid_select_blockJsonDefinition, rfid_read_blockJsonDefinition];

export const blockIDs = [rfid_select_blockID, rfid_read_blockID];

export const GADGET_NAME = PORT_NAMES.RFID_READER;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
