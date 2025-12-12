import { PORT_NAMES } from '@forth-blockly/blocks/setup/_images';

import {
	blockType as oled_circ_blockID,
	blockJsonDefinition as oled_circ_blockJsonDefinition,
} from './oled-circ';
import {
	blockType as oled_cls_blockID,
	blockJsonDefinition as oled_cls_blockJsonDefinition,
} from './oled-cls';
import {
	blockType as oled_drawl_blockID,
	blockJsonDefinition as oled_drawl_blockJsonDefinition,
} from './oled-drawl';
import {
	blockType as oled_number_function_blockID,
	blockJsonDefinition as oled_number_function_blockJsonDefinition,
} from './oled-num';
import {
	blockType as oled_pixel_blockID,
	blockJsonDefinition as oled_pixel_blockJsonDefinition,
} from './oled-pixel';
import {
	blockType as oled_print_blockID,
	blockJsonDefinition as oled_print_blockJsonDefinition,
} from './oled-print-string';
import {
	blockType as oled_println_blockID,
	blockJsonDefinition as oled_println_blockJsonDefinition,
} from './oled-println-string';
import {
	blockType as oled_rect_blockID,
	blockJsonDefinition as oled_rect_blockJsonDefinition,
} from './oled-rect';
import {
	blockType as oled_round_rect_blockID,
	blockJsonDefinition as oled_round_rect_blockJsonDefinition,
} from './oled-round-rect';
import {
	blockType as oled_select_blockID,
	blockJsonDefinition as oled_select_blockJsonDefinition,
} from './oled-select';
import {
	blockType as oled_setcursor_blockID,
	blockJsonDefinition as oled_setcursor_blockJsonDefinition,
} from './oled-setcursor';
import {
	blockType as oled_show_blockID,
	blockJsonDefinition as oled_show_blockJsonDefinition,
} from './oled-show';
import {
	blockType as oled_string_input_blockID,
	blockJsonDefinition as oled_string_input_blockJsonDefinition,
} from './oled-string-input';

export const categoryBlocks = [
	oled_select_blockJsonDefinition,
	oled_cls_blockJsonDefinition,
	oled_circ_blockJsonDefinition,
	oled_drawl_blockJsonDefinition,
	oled_rect_blockJsonDefinition,
	oled_round_rect_blockJsonDefinition,
	oled_number_function_blockJsonDefinition,
	oled_setcursor_blockJsonDefinition,
	oled_pixel_blockJsonDefinition,
	oled_show_blockJsonDefinition,
	oled_string_input_blockJsonDefinition,
	oled_print_blockJsonDefinition,
	oled_println_blockJsonDefinition,
];

export const blockIDs = [
	oled_select_blockID,
	oled_cls_blockID,
	oled_circ_blockID,
	oled_drawl_blockID,
	oled_rect_blockID,
	oled_round_rect_blockID,
	oled_number_function_blockID,
	oled_setcursor_blockID,
	oled_pixel_blockID,
	oled_show_blockID,
	oled_string_input_blockID,
	oled_print_blockID,
	oled_println_blockID,
];
export const GADGET_NAME = PORT_NAMES.OLED_DISPLAY;

export const GADGET_DATA = {
	definitions: categoryBlocks,
	ids: blockIDs,
	name: GADGET_NAME,
};
