import { EthernetPort } from 'lucide-react';

import { COLOR_MAP } from '@forth-blockly/themes/colors';

import { GADGET_DATA as BRICK_MOTOR_GADGET_DATA } from './brick-motors';
import { GADGET_DATA as DC_MOTOR_GADGET_DATA } from './dc-motors';
import { GADGET_DATA as GYROSCOPE_GADGET_DATA } from './gyroscope';
import { GADGET_DATA as LED_BANK_GADGET_DATA } from './led-array';
import { GADGET_DATA as LIGHT_LEVEL_GADGET_DATA } from './light-sensor';
import { GADGET_DATA as MOISTURE_GADGET_DATA } from './moisture-sensor';
import { GADGET_DATA as OLED_DISPLAY_GADGET_DATA } from './oled-display';
import { GADGET_DATA as PUSH_BUTTON_GADGET_DATA } from './push-button';
import { GADGET_DATA as RFID_READER_GADGET_DATA } from './RFID/';
import { GADGET_DATA as RADAR_GADGET_DATA } from './radar';
import { GADGET_DATA as SERVO_GADGET_DATA } from './rc-servo';
import { GADGET_DATA as REMOTE_SOCKET_GADGET_DATA } from './remote-socket';
import { GADGET_DATA as ROTARY_ENCODER_GADGET_DATA } from './rotary-encoder';
import { GADGET_DATA as SLIDE_SWITCH_GADGET_DATA } from './slide-switch';
import { GADGET_DATA as SPEAKER_GADGET_DATA } from './song';
import { GADGET_DATA as STEP_MOTOR_GADGET_DATA } from './stepper';
import { GADGET_DATA as TEMPERATURE_GADGET_DATA } from './temperature-probe';

// Define the dynamic category name
export const DYNAMIC_CATEGORY_NAME = 'Gadgets';

// Define a type for gadget data
export interface GadgetData {
	name: string;
	ids: string[];
	definitions: any[];
}

// Central registry for all gadgets
export const GADGET_REGISTRY: Record<string, GadgetData> = {
	[LED_BANK_GADGET_DATA.name]: LED_BANK_GADGET_DATA,
	[PUSH_BUTTON_GADGET_DATA.name]: PUSH_BUTTON_GADGET_DATA,
	[TEMPERATURE_GADGET_DATA.name]: TEMPERATURE_GADGET_DATA,
	[DC_MOTOR_GADGET_DATA.name]: DC_MOTOR_GADGET_DATA,
	[BRICK_MOTOR_GADGET_DATA.name]: BRICK_MOTOR_GADGET_DATA,
	[SLIDE_SWITCH_GADGET_DATA.name]: SLIDE_SWITCH_GADGET_DATA,
	[LIGHT_LEVEL_GADGET_DATA.name]: LIGHT_LEVEL_GADGET_DATA,
	[GYROSCOPE_GADGET_DATA.name]: GYROSCOPE_GADGET_DATA,
	[SERVO_GADGET_DATA.name]: SERVO_GADGET_DATA,
	[ROTARY_ENCODER_GADGET_DATA.name]: ROTARY_ENCODER_GADGET_DATA,
	[OLED_DISPLAY_GADGET_DATA.name]: OLED_DISPLAY_GADGET_DATA,
	[SPEAKER_GADGET_DATA.name]: SPEAKER_GADGET_DATA,
	[STEP_MOTOR_GADGET_DATA.name]: STEP_MOTOR_GADGET_DATA,
	[RADAR_GADGET_DATA.name]: RADAR_GADGET_DATA,
	[REMOTE_SOCKET_GADGET_DATA.name]: REMOTE_SOCKET_GADGET_DATA,
	[MOISTURE_GADGET_DATA.name]: MOISTURE_GADGET_DATA,
	[RFID_READER_GADGET_DATA.name]: RFID_READER_GADGET_DATA,
	// Add new gadgets here
	// Add new gadgets here
};

// Default toolbox category for current gadgets
export const CURRENT_GADGET_TOOLBOX: ForthBlockly.ToolboxCategory = {
	categoryColor: COLOR_MAP.GADGET.category,
	color: COLOR_MAP.GADGET.block,
	contents: [],
	icon: EthernetPort,
	kind: 'category',
	name: DYNAMIC_CATEGORY_NAME,
	visible: true,
};

// Simplified function to update gadget category
export const updateCurrentGadgetCategory = (gadgetNames: string[]): ForthBlockly.Contents[] => {
	const gadgetBlocks = gadgetNames
		.map((name) => GADGET_REGISTRY[name])
		.filter(Boolean)
		.flatMap((gadget) =>
			gadget.ids.map((id) => ({
				kind: 'block' as const,
				type: id,
			})),
		);

	CURRENT_GADGET_TOOLBOX.contents = gadgetBlocks;

	return gadgetBlocks;
};
