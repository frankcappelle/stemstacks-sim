import { METER_IMAGE, RADAR_SCREEN_IMAGE } from '@forth-blockly/blocks/meters/_images';
import {
	BLANK_PORT_IMAGE,
	BRICK_MOTOR_PORT_IMAGE,
	DC_MOTOR_PORT_IMAGE,
	GYROSCOPE_PORT_IMAGE,
	HALL_EFFECT_PORT_IMAGE,
	LED_BANK_PORT_IMAGE,
	LIGHT_LEVEL_PORT_IMAGE,
	OLED_DISPLAY_PORT_IMAGE,
	PUSH_BUTTON_PORT_IMAGE,
	RADAR_PORT_IMAGE,
	ROTARY_ENCODER_PORT_IMAGE,
	SERVO_PORT_IMAGE,
	SLIDE_SWITCH_PORT_IMAGE,
	SPEAKER_PORT_IMAGE,
	STEP_MOTOR_PORT_IMAGE,
	TEMPERATURE_PORT_IMAGE,
} from '@forth-blockly/blocks/setup/_images';

// Define image types and their images
export const IMAGE_TYPES = {
	BLANK: BLANK_PORT_IMAGE.name,
	BRICK_MOTOR: BRICK_MOTOR_PORT_IMAGE.name,
	DC_MOTOR: DC_MOTOR_PORT_IMAGE.name,
	GYROSCOPE: GYROSCOPE_PORT_IMAGE.name,
	HALL_EFFECT: HALL_EFFECT_PORT_IMAGE.name,
	LED_BANK: LED_BANK_PORT_IMAGE.name,
	LIGHT_LEVEL: LIGHT_LEVEL_PORT_IMAGE.name,
	METER: METER_IMAGE.id,
	OLED_DISPLAY: OLED_DISPLAY_PORT_IMAGE.name,
	PUSH_BUTTON: PUSH_BUTTON_PORT_IMAGE.name,
	RADAR: RADAR_PORT_IMAGE.name,
	RADAR_SCREEN: RADAR_SCREEN_IMAGE.id,
	ROTARY_ENCODER: ROTARY_ENCODER_PORT_IMAGE.name,
	SERVO: SERVO_PORT_IMAGE.name,
	SLIDE_SWITCH: SLIDE_SWITCH_PORT_IMAGE.name,
	SPEAKER: SPEAKER_PORT_IMAGE.name,
	STEP_MOTOR: STEP_MOTOR_PORT_IMAGE.name,
	TEMPERATURE: TEMPERATURE_PORT_IMAGE.name,
};

// Store base64 images for each port type
export const IMAGES: Record<string, { id: string; base64: string }> = {
	[IMAGE_TYPES.BLANK]: BLANK_PORT_IMAGE,
	[IMAGE_TYPES.TEMPERATURE]: TEMPERATURE_PORT_IMAGE,
	[IMAGE_TYPES.PUSH_BUTTON]: PUSH_BUTTON_PORT_IMAGE,
	[IMAGE_TYPES.SLIDE_SWITCH]: SLIDE_SWITCH_PORT_IMAGE,
	[IMAGE_TYPES.LIGHT_LEVEL]: LIGHT_LEVEL_PORT_IMAGE,
	[IMAGE_TYPES.METER]: METER_IMAGE,
	[IMAGE_TYPES.RADAR_SCREEN]: RADAR_SCREEN_IMAGE,
	[IMAGE_TYPES.RADAR]: RADAR_PORT_IMAGE,
	[IMAGE_TYPES.BRICK_MOTOR]: BRICK_MOTOR_PORT_IMAGE,
	[IMAGE_TYPES.DC_MOTOR]: DC_MOTOR_PORT_IMAGE,
	[IMAGE_TYPES.GYROSCOPE]: GYROSCOPE_PORT_IMAGE,
	[IMAGE_TYPES.LED_BANK]: LED_BANK_PORT_IMAGE,
	[IMAGE_TYPES.HALL_EFFECT]: HALL_EFFECT_PORT_IMAGE,
	[IMAGE_TYPES.SERVO]: SERVO_PORT_IMAGE,
	[IMAGE_TYPES.ROTARY_ENCODER]: ROTARY_ENCODER_PORT_IMAGE,
	[IMAGE_TYPES.OLED_DISPLAY]: OLED_DISPLAY_PORT_IMAGE,
	[IMAGE_TYPES.SPEAKER]: SPEAKER_PORT_IMAGE,
	[IMAGE_TYPES.STEP_MOTOR]: STEP_MOTOR_PORT_IMAGE,
};

// Pre-load images with better error handling
export const loadImages = async (): Promise<Record<string, { id: string; base64: string }>> => {
	const imagePromises: Promise<[string, { id: string; base64: string } | null]>[] = Object.entries(
		IMAGES,
	).map(([imageType, image]) => {
		return new Promise((resolve) => {
			const img = new Image();
			img.onload = () => resolve([imageType, image]);
			img.onerror = () => {
				console.warn(`Failed to load image for image type: ${imageType}`);
				resolve([imageType, null]); // Return null instead of rejecting
			};
			img.src = image.base64;
		});
	});

	const results = await Promise.all(imagePromises);
	return Object.fromEntries(results) as Record<string, { id: string; base64: string }>;
};
