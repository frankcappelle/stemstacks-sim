import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as stepper_blockID,
	blockJsonDefinition as stepper_blockJsonDefinition,
} from './stepper';

export const categoryBlocks = [stepper_blockJsonDefinition];

export const blockIDs = [stepper_blockID];

export const GADGET_NAME = PORT_NAMES.STEP_MOTOR;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
