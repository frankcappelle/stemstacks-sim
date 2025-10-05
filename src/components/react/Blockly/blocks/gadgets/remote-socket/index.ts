import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as remote_socket_blockID,
	blockJsonDefinition as remote_socket_blockJsonDefinition,
} from './remote-socket';

export const categoryBlocks = [remote_socket_blockJsonDefinition];

export const blockIDs = [remote_socket_blockID];

export const GADGET_NAME = PORT_NAMES.REMOTE_SOCKET;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
