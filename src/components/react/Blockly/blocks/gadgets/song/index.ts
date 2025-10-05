import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as my_songs_blockID,
	blockJsonDefinition as my_songs_blockJsonDefinition,
} from './my-songs';
import {
	blockType as note_blockID,
	blockJsonDefinition as note_blockJsonDefinition,
} from './notes';
import { blockType as song_blockID, blockJsonDefinition as song_blockJsonDefinition } from './song';

export const categoryBlocks = [
	song_blockJsonDefinition,
	note_blockJsonDefinition,
	my_songs_blockJsonDefinition,
];

export const blockIDs = [song_blockID, note_blockID, my_songs_blockID];

export const GADGET_NAME = PORT_NAMES.SPEAKER;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
