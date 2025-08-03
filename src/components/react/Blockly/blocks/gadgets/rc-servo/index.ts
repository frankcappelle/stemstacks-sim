import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as rc_servo_blockID,
	blockJsonDefinition as rc_servo_blockJsonDefinition,
} from './rc-servo';
import {
	blockType as rc_servo_stack_blockID,
	blockJsonDefinition as rc_servo_stack_blockJsonDefinition,
} from './rc-servo-stack';

export const categoryBlocks = [rc_servo_blockJsonDefinition, rc_servo_stack_blockJsonDefinition];

export const blockIDs = [rc_servo_blockID, rc_servo_stack_blockID];

export const GADGET_NAME = PORT_NAMES.SERVO;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
