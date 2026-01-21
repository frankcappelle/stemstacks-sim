import { type Block, type Events, FieldDropdown } from 'blockly';

import {
	dynamicFields as widget_dropdown_dynamicFields,
	blockType as widget_dropdown_type,
} from '@/components/react/Blockly/blocks/function-widgets/from-widget-dropdown';
import {
	dynamicFields as led_array_dynamicFields,
	blockType as led_array_type,
} from '@/components/react/Blockly/blocks/gadgets/led-array/led-array';
// Import OLED display blocks
import {
	dynamicFields as oled_circ_dynamicFields,
	blockType as oled_circ_type,
	dynamicFields as oled_ellipse_dynamicFields,
	blockType as oled_ellipse_type,
} from '@/components/react/Blockly/blocks/gadgets/oled-display/oled-circ';
import {
	dynamicFields as oled_cls_dynamicFields,
	blockType as oled_cls_type,
} from '@/components/react/Blockly/blocks/gadgets/oled-display/oled-cls';
import {
	dynamicFields as oled_drawl_dynamicFields,
	blockType as oled_drawl_type,
} from '@/components/react/Blockly/blocks/gadgets/oled-display/oled-drawl';
import {
	dynamicFields as oled_num_dynamicFields,
	blockType as oled_num_type,
} from '@/components/react/Blockly/blocks/gadgets/oled-display/oled-num';
import {
	dynamicFields as oled_pixel_dynamicFields,
	blockType as oled_pixel_type,
} from '@/components/react/Blockly/blocks/gadgets/oled-display/oled-pixel';
import {
	dynamicFields as oled_string_dynamicFields,
	blockType as oled_string_type,
} from '@/components/react/Blockly/blocks/gadgets/oled-display/oled-print-string';
import {
	dynamicFields as oled_rect_dynamicFields,
	blockType as oled_rect_type,
} from '@/components/react/Blockly/blocks/gadgets/oled-display/oled-rect';
import {
	dynamicFields as oled_setcursor_dynamicFields,
	blockType as oled_setcursor_type,
} from '@/components/react/Blockly/blocks/gadgets/oled-display/oled-setcursor';
import {
	dynamicFields as oled_show_dynamicFields,
	blockType as oled_show_type,
} from '@/components/react/Blockly/blocks/gadgets/oled-display/oled-show';
import {
	dynamicFields as push_button_dynamicFields,
	blockType as push_button_type,
} from '@/components/react/Blockly/blocks/gadgets/push-button/push-button';
import {
	dynamicFields as rc_servo_dynamicFields,
	blockType as rc_servo_type,
} from '@/components/react/Blockly/blocks/gadgets/rc-servo/rc-servo';
import {
	dynamicFields as preset_count_dynamicFields,
	blockType as preset_count_type,
} from '@/components/react/Blockly/blocks/gadgets/rotary-encoder/preset-count';
import {
	dynamicFields as re_button_value_dynamicFields,
	blockType as re_button_value_type,
} from '@/components/react/Blockly/blocks/gadgets/rotary-encoder/re-button';
import {
	dynamicFields as re_min_max_dynamicFields,
	blockType as re_min_max_type,
} from '@/components/react/Blockly/blocks/gadgets/rotary-encoder/re-min-max';
import {
	dynamicFields as re_store_value_dynamicFields,
	blockType as re_store_value_type,
} from '@/components/react/Blockly/blocks/gadgets/rotary-encoder/re-store-revlaue';
import {
	dynamicFields as rotary_encoder_dynamicFields,
	blockType as rotary_encoder_type,
} from '@/components/react/Blockly/blocks/gadgets/rotary-encoder/rotary-encoder';
import {
	dynamicFields as slide_switch_dynamicFields,
	blockType as slide_switch_type,
} from '@/components/react/Blockly/blocks/gadgets/slide-switch/slide-switch';
import {
	dynamicFields as song_dynamicFields,
	blockType as song_type,
} from '@/components/react/Blockly/blocks/gadgets/song/song';
import {
	dynamicFields as stepper_dynamicFields,
	blockType as stepper_type,
} from '@/components/react/Blockly/blocks/gadgets/stepper/stepper';
import {
	dynamicFields as temperature_probe_dynamicFields,
	blockType as temperature_probe_type,
} from '@/components/react/Blockly/blocks/gadgets/temperature-probe/temperature-probe';

import { blockType as HORIZONTAL_SLIDE_TYPE } from '@forth-blockly/blocks/button/horizontal-slide';
import { blockType as PUSH_BUTTON_TYPE } from '@/components/react/Blockly/blocks/gadgets/push-button/push-button';
import { blockType as SLIDE_SWITCH_TYPE } from '@forth-blockly/blocks/button/slide-switch';
import { blockType as TFT_BUTTON_TYPE } from '@forth-blockly/blocks/button/tft-button';
import { blockType as TOGGLE_BUTTON_TYPE } from '@forth-blockly/blocks/button/toggle-button';
import { blockType as VERTICAL_SLIDE_TYPE } from '@forth-blockly/blocks/button/vertical-slide';
import { blockType as ANALOG_METER_TYPE } from '@forth-blockly/blocks/meters/analog-meter';
import { blockType as GYRO_SCREEN_TYPE } from '@forth-blockly/blocks/meters/gyro-screen';
import { blockType as RADAR_SCREEN_TYPE } from '@forth-blockly/blocks/meters/radar-screen';

import { PortUtils } from '@forth-blockly/utils';

import { $frameWorkspaceRef, $functionWorkspaceRef } from '@forth-state';

export {
	PUSH_BUTTON_TYPE,
	TFT_BUTTON_TYPE,
	TOGGLE_BUTTON_TYPE,
	VERTICAL_SLIDE_TYPE,
	HORIZONTAL_SLIDE_TYPE,
	SLIDE_SWITCH_TYPE,
	ANALOG_METER_TYPE,
	RADAR_SCREEN_TYPE,
	GYRO_SCREEN_TYPE,
};

export enum DYNAMIC_ACTIONS {
	FRAME_SETUP = 'FRAME_SETUP',
	WIDGET_CHANGE = 'WIDGET_CHANGE',
}

export const WIDGET_DROPDOWN = 'WIDGET_CHANGE';

export const DEPENDENT_BLOCKS = {
	[DYNAMIC_ACTIONS.FRAME_SETUP]: [
		{
			TYPE: led_array_type,
			VALUE: led_array_dynamicFields,
		},
		{
			TYPE: push_button_type,
			VALUE: push_button_dynamicFields,
		},
		{
			TYPE: temperature_probe_type,
			VALUE: temperature_probe_dynamicFields,
		},
		{
			TYPE: slide_switch_type,
			VALUE: slide_switch_dynamicFields,
		},
		{
			TYPE: stepper_type,
			VALUE: stepper_dynamicFields,
		},
		{
			TYPE: song_type,
			VALUE: song_dynamicFields,
		},
		{
			TYPE: rc_servo_type,
			VALUE: rc_servo_dynamicFields,
		},
		{
			TYPE: rotary_encoder_type,
			VALUE: rotary_encoder_dynamicFields,
		},
		{
			TYPE: re_min_max_type,
			VALUE: re_min_max_dynamicFields,
		},
		{
			TYPE: preset_count_type,
			VALUE: preset_count_dynamicFields,
		},
		{
			TYPE: re_store_value_type,
			VALUE: re_store_value_dynamicFields,
		},
		{
			TYPE: re_button_value_type,
			VALUE: re_button_value_dynamicFields,
		},

		// OLED Display blocks
		{
			TYPE: oled_circ_type,
			VALUE: oled_circ_dynamicFields,
		},
		{
			TYPE: oled_ellipse_type,
			VALUE: oled_ellipse_dynamicFields,
		},
		{
			TYPE: oled_cls_type,
			VALUE: oled_cls_dynamicFields,
		},
		{
			TYPE: oled_drawl_type,
			VALUE: oled_drawl_dynamicFields,
		},
		{
			TYPE: oled_num_type,
			VALUE: oled_num_dynamicFields,
		},
		{
			TYPE: oled_pixel_type,
			VALUE: oled_pixel_dynamicFields,
		},
		{
			TYPE: oled_rect_type,
			VALUE: oled_rect_dynamicFields,
		},
		{
			TYPE: oled_setcursor_type,
			VALUE: oled_setcursor_dynamicFields,
		},
		{
			TYPE: oled_string_type,
			VALUE: oled_string_dynamicFields,
		},
		{
			TYPE: oled_show_type,
			VALUE: oled_show_dynamicFields,
		},
	],
	[DYNAMIC_ACTIONS.WIDGET_CHANGE]: [
		{
			TYPE: widget_dropdown_type,
			VALUE: widget_dropdown_dynamicFields,
		},
	],
} as const;

export const handleDynamicDependencies = (
	key: DYNAMIC_ACTIONS,
	_changeEvent?: Events.BlockCreate | Events.BlockChange | Events.BlockDelete | Events.BlockChange,
): void => {
	const functionWorkspace = $functionWorkspaceRef.get();
	if (!functionWorkspace) return;

	const dependentBlocksArray = DEPENDENT_BLOCKS[key];

	dependentBlocksArray.forEach(({ TYPE, VALUE }) => {
		const dependentBlocks = functionWorkspace.getBlocksByType(TYPE);
		if (!dependentBlocks?.length) return;

		dependentBlocks.forEach((block: Block) => {
			Object.values(VALUE).forEach((fieldName) => {
				// Special handling for port dropdown fields
				if (fieldName === 'port_dropdown') {
					handlePortDropdownUpdate(block, fieldName as string);
				} else {
					// Default behavior for other fields
					block.setFieldValue('', fieldName as string);
				}
			});
		});
	});
};

// Helper function to handle port dropdown field updates
const handlePortDropdownUpdate = (block: Block, fieldName: string): void => {
	try {
		const field = block.getField(fieldName);
		if (field && field instanceof FieldDropdown) {
			// Get current value
			const currentValue = field.getValue();

			// For port dropdowns, we need to check if the current value is still valid
			// by getting fresh options from PortUtils
			const portUtils = PortUtils.getInstance();

			// We know this is a port dropdown, so we can get the port name from the block type
			// and regenerate the options to check validity
			let isCurrentValueValid = true;

			// If current value is not empty, we need to validate it
			if (currentValue && currentValue !== '') {
				// Try to get the port options for temperature (we'll handle other types later)
				// For now, let's just clear invalid values
				const frameWorkspace = $frameWorkspaceRef.get();
				if (frameWorkspace) {
					const frameSetupBlocks = frameWorkspace.getBlocksByType('frame_setup');
					if (frameSetupBlocks.length > 0) {
						const frameSetupBlock = frameSetupBlocks[0];
						const allPorts = portUtils.getAllPorts();

						// Check if the current port value is still configured in frame setup
						let portStillExists = false;
						allPorts.forEach((port, index) => {
							try {
								const portValue = frameSetupBlock.getFieldValue(port);
								const portNumber = `P${index + 1}`;
								if (portNumber === currentValue && portValue !== '') {
									portStillExists = true;
								}
							} catch (_error) {
								// Ignore errors for individual ports
							}
						});

						if (!portStillExists) {
							isCurrentValueValid = false;
						}
					}
				}
			}

			// If current value is not valid, clear it
			if (!isCurrentValueValid) {
				block.setFieldValue('', fieldName);
			}

			// The dropdown options will be automatically refreshed when the field is accessed
			// due to the menu generator function in PortUtils
		}
	} catch (error) {
		console.error(`Error updating port dropdown for field ${fieldName}:`, error);
		// Fallback to clearing the field
		try {
			block.setFieldValue('', fieldName);
		} catch (fallbackError) {
			console.error(`Error in fallback for field ${fieldName}:`, fallbackError);
		}
	}
};
