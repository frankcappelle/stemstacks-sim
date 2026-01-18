import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { DYNAMIC_CATEGORY_NAME, updateCurrentGadgetCategory } from '@forth-blockly/blocks/gadgets';

import { DYNAMIC_ACTIONS, handleDynamicDependencies } from '@forth-blockly/utils';

import { $frameWorkspaceRef, $functionWorkspaceRef } from '@forth-state';

import {
	BLANK_PORT_IMAGE,
	BRICK_MOTOR_PORT_IMAGE,
	DC_MOTOR_PORT_IMAGE,
	GYROSCOPE_PORT_IMAGE,
	LED_BANK_PORT_IMAGE,
	LIGHT_LEVEL_PORT_IMAGE,
	MOISTURE_PORT_IMAGE,
	OLED_DISPLAY_PORT_IMAGE,
	PUSH_BUTTON_PORT_IMAGE,
	RADAR_PORT_IMAGE,
	REMOTE_SOCKET_PORT_IMAGE,
	RFID_READER_PORT_IMAGE,
	ROTARY_ENCODER_PORT_IMAGE,
	SERVO_PORT_IMAGE,
	SLIDE_SWITCH_PORT_IMAGE,
	SPEAKER_PORT_IMAGE,
	STEP_MOTOR_PORT_IMAGE,
	TEMPERATURE_PORT_IMAGE,
} from './_images';

export const ALL_PORTS = ['port_1', 'port_2', 'port_3', 'port_4'];

const PORT_OPTIONS = [
	[
		{
			alt: 'Blank',
			height: 90,
			src: BLANK_PORT_IMAGE.base64,
			width: 90,
		},
		BLANK_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Temperature',
			height: 90,
			src: TEMPERATURE_PORT_IMAGE.base64,
			width: 90,
		},
		TEMPERATURE_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Button',
			height: 90,
			src: PUSH_BUTTON_PORT_IMAGE.base64,
			width: 90,
		},
		PUSH_BUTTON_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Slide Switch',
			height: 90,
			src: SLIDE_SWITCH_PORT_IMAGE.base64,
			width: 90,
		},
		SLIDE_SWITCH_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Light Level',
			height: 90,
			src: LIGHT_LEVEL_PORT_IMAGE.base64,
			width: 90,
		},
		LIGHT_LEVEL_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Brick Motor',
			height: 90,
			src: BRICK_MOTOR_PORT_IMAGE.base64,
			width: 90,
		},
		BRICK_MOTOR_PORT_IMAGE.name,
	],
	[
		{
			alt: 'DC Motor',
			height: 90,
			src: DC_MOTOR_PORT_IMAGE.base64,
			width: 90,
		},
		DC_MOTOR_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Remote Socket',
			height: 90,
			src: REMOTE_SOCKET_PORT_IMAGE.base64,
			width: 90,
		},
		REMOTE_SOCKET_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Gyroscope',
			height: 90,
			src: GYROSCOPE_PORT_IMAGE.base64,
			width: 90,
		},
		GYROSCOPE_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Led-Bank',
			height: 90,
			src: LED_BANK_PORT_IMAGE.base64,
			width: 90,
		},
		LED_BANK_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Servo',
			height: 90,
			src: SERVO_PORT_IMAGE.base64,
			width: 90,
		},
		SERVO_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Rotary-Encoder',
			height: 90,
			src: ROTARY_ENCODER_PORT_IMAGE.base64,
			width: 90,
		},
		ROTARY_ENCODER_PORT_IMAGE.name,
	],
	[
		{
			alt: 'OLED-Display',
			height: 90,
			src: OLED_DISPLAY_PORT_IMAGE.base64,
			width: 90,
		},
		OLED_DISPLAY_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Speaker',
			height: 90,
			src: SPEAKER_PORT_IMAGE.base64,
			width: 90,
		},
		SPEAKER_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Step-Motor',
			height: 90,
			src: STEP_MOTOR_PORT_IMAGE.base64,
			width: 90,
		},
		STEP_MOTOR_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Radar',
			height: 90,
			src: RADAR_PORT_IMAGE.base64,
			width: 90,
		},
		RADAR_PORT_IMAGE.name,
	],
	[
		{
			alt: 'Moisture',
			height: 90,
			src: MOISTURE_PORT_IMAGE.base64,
			width: 90,
		},
		MOISTURE_PORT_IMAGE.name,
	],
	[
		{
			alt: 'RFID Reader',
			height: 90,
			src: RFID_READER_PORT_IMAGE.base64,
			width: 90,
		},
		RFID_READER_PORT_IMAGE.name,
	],
];

/**
 * @blockName Frame Setup
 * @blockDescription The main setup block for configuring the STEM Stacks hardware frame. Assigns gadgets to the 5 available ports and contains setup code for the TFT display widgets.
 *
 * @param {field_checkbox} preview - Whether to show gadgets on the cube display
 *   @default TRUE
 *
 * @param {field_grid_dropdown_base64} port_1 - Gadget type for Port 1
 *   @options [Temperature, Button, Slide Switch, Light Level, Brick Motor, DC Motor, etc.]
 *   @default Blank
 *
 * @param {field_grid_dropdown_base64} port_2 - Gadget type for Port 2
 * @param {field_grid_dropdown_base64} port_3 - Gadget type for Port 3
 * @param {field_grid_dropdown_base64} port_4 - Gadget type for Port 4
 * @param {field_grid_dropdown_base64} port_5 - Gadget type for Port 5
 *
 * @param {input_statement} setup_blocks - Setup blocks for TFT widgets and initialization
 *
 * @example
 * // Initialize with temperature sensor on port 1 and DC motor on port 2
 * : initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 TEMPERATURE-INIT P2 DCMOTOR-INIT ; initStemStacks
 */

export const blockType = 'frame_setup';

const TRANSPARENT_PIXEL =
	'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

export const blockJsonDefinition = {
	args0: [
		{
			checked: true,
			name: 'preview',
			type: 'field_checkbox',
		},
		{
			name: '',
			type: 'input_dummy',
		},
		// Row 2: Labels with spacers
		{
			alt: 'spacer',
			height: 1,
			src: TRANSPARENT_PIXEL,
			type: 'field_image',
			width: 14,
		},
		{
			alt: 'spacer',
			height: 1,
			src: TRANSPARENT_PIXEL,
			type: 'field_image',
			width: 55,
		},
		{
			alt: 'spacer',
			height: 1,
			src: TRANSPARENT_PIXEL,
			type: 'field_image',
			width: 55,
		},
		{
			alt: 'spacer',
			height: 1,
			src: TRANSPARENT_PIXEL,
			type: 'field_image',
			width: 55,
		},

		{
			name: '',
			type: 'input_dummy',
		},
		// Row 3: Dropdowns
		{
			columns: '6',
			name: 'port_1',
			options: PORT_OPTIONS,
			type: 'field_grid_dropdown_base64',
		},
		{
			columns: '6',
			name: 'port_2',
			options: PORT_OPTIONS,
			type: 'field_grid_dropdown_base64',
		},
		{
			columns: '6',
			name: 'port_3',
			options: PORT_OPTIONS,
			type: 'field_grid_dropdown_base64',
		},
		{
			columns: '6',
			name: 'port_4',
			options: PORT_OPTIONS,
			type: 'field_grid_dropdown_base64',
		},

		{
			name: '',
			type: 'input_dummy',
		},
		{
			align: 'CENTRE',
			name: '',
			type: 'input_dummy',
		},
		{
			align: 'CENTRE',
			name: '',
			type: 'input_dummy',
		},
		{
			name: 'setup_blocks',
			type: 'input_statement',
			value: 'setup_blocks',
		},
		{
			align: 'CENTRE',
			name: '',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.SETUP.block,
	helpUrl: '',
	message0:
		' Show Gadgets on Cube:%1 %2 %3 PORT-1 %4  PORT-2 %5 PORT-3 %6 PORT-4 %7 %8 %9 %10 %11 %12 ↑ Pick-a-Gadget ↑ %13 ↓ Place-a-Widget ↓ %14 %15 %16  ',
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	const preview = block.getFieldValue('preview') === 'TRUE' ? '-1' : '0';
	let dropdown_port_1 = block.getFieldValue('port_1');
	if (dropdown_port_1 !== '') {
		dropdown_port_1 = `P1 ${dropdown_port_1}-INIT `;
	}
	let dropdown_port_2 = block.getFieldValue('port_2');
	if (dropdown_port_2 !== '') {
		dropdown_port_2 = `P2 ${dropdown_port_2}-INIT `;
	}
	let dropdown_port_3 = block.getFieldValue('port_3');
	if (dropdown_port_3 !== '') {
		dropdown_port_3 = `P3 ${dropdown_port_3}-INIT `;
	}
	let dropdown_port_4 = block.getFieldValue('port_4');
	if (dropdown_port_4 !== '') {
		dropdown_port_4 = `P4 ${dropdown_port_4}-INIT `;
	}
	/* Removed port 5 logic */
	const statement_setup_blocks = generator.statementToCode(block, 'setup_blocks');
	const code = `: initStemStacks init_ports cls  ${preview} setPreviewGadgets drawrj45   ${dropdown_port_1}${dropdown_port_2}${dropdown_port_3}${dropdown_port_4}${statement_setup_blocks} ; \ninitStemStacks \n`;

	return code;
};

canvasGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	const preview = block.getFieldValue('preview') === 'TRUE' ? 'true' : 'false';
	const dropdown_port_1 = block.getFieldValue('port_1');
	const dropdown_port_2 = block.getFieldValue('port_2');
	const dropdown_port_3 = block.getFieldValue('port_3');
	const dropdown_port_4 = block.getFieldValue('port_4');
	/* Removed port 5 logic */
	const statement_setup_blocks = generator.statementToCode(block, 'setup_blocks');
	// No whitespace or newlines to ensure valid JSON
	const code = `{"command":"configPorts","args":["${preview}","${dropdown_port_1}","${dropdown_port_2}","${dropdown_port_3}","${dropdown_port_4}"]}${statement_setup_blocks ? `,${statement_setup_blocks}` : ''}`;

	return code;
};

// Helper function to get port values from a block
const getPortValues = (block: Block): string[] => {
	return ALL_PORTS.map((port) => block.getFieldValue(port));
};

// Helper function to update toolbox with new contents
const updateToolboxContents = (
	workspace: any,
	categoryName: string,
	newContents: ForthBlockly.Contents[],
): void => {
	const categories = workspace.getToolbox().getToolboxItems();
	const dynamicCategory = categories.find((category: any) => category.name_ === categoryName);
	if (dynamicCategory) {
		const shouldBeVisible = newContents.length > 0;
		if (typeof dynamicCategory.setVisible === 'function') {
			dynamicCategory.setVisible(shouldBeVisible);
		}

		if (shouldBeVisible) {
			let oldContents = dynamicCategory.flyoutItems_ || [];
			// update only if the new contents are different from the old contents
			if (JSON.stringify(oldContents) !== JSON.stringify(newContents)) {
				oldContents = newContents;
				dynamicCategory.updateFlyoutContents(newContents);
			}
		}
	}
};

// Helper function to handle block changes
const handleBlockChange = (changeEvent: Events.BlockCreate | Events.BlockChange): void => {
	const frameWorkspace = $frameWorkspaceRef.get();
	const functionWorkspace = $functionWorkspaceRef.get();

	if (!frameWorkspace || !functionWorkspace) return;

	const block = frameWorkspace.getBlockById(changeEvent.blockId);
	if (!block) return;

	const portValues = getPortValues(block);
	const nonBlankPorts = portValues.filter((port) => port !== BLANK_PORT_IMAGE.name);

	// remove duplicates
	const uniquePorts = Array.from(new Set(nonBlankPorts));

	const newContents = updateCurrentGadgetCategory(uniquePorts);
	updateToolboxContents(functionWorkspace, DYNAMIC_CATEGORY_NAME, newContents);
};

// Helper function to update gadgets from frame workspace
export const updateGadgetsFromFrameWorkspace = (): void => {
	const frameWorkspace = $frameWorkspaceRef.get();
	const functionWorkspace = $functionWorkspaceRef.get();

	if (!frameWorkspace || !functionWorkspace) return;

	// Find the frame_setup block
	const blocks = frameWorkspace.getAllBlocks();
	const frameSetupBlock = blocks.find((block: Block) => block.type === blockType);

	if (!frameSetupBlock) return;

	const portValues = getPortValues(frameSetupBlock);
	const nonBlankPorts = portValues.filter((port) => port !== BLANK_PORT_IMAGE.name);
	// remove duplicates
	const uniquePorts = Array.from(new Set(nonBlankPorts));

	const newContents = updateCurrentGadgetCategory(uniquePorts);
	updateToolboxContents(functionWorkspace, DYNAMIC_CATEGORY_NAME, newContents);
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.setDeletable(false);
		this.setMovable(false);
		this.onchange = (changeEvent: Events.Abstract) => {
			if (changeEvent.type === Events.BLOCK_CREATE || changeEvent.type === Events.BLOCK_CHANGE) {
				handleBlockChange(changeEvent as Events.BlockCreate | Events.BlockChange);
				handleDynamicDependencies(DYNAMIC_ACTIONS.FRAME_SETUP);
				// TODO: handle the already populated fields as well
			}
		};
	},
};
