import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

export const blockType = 'oled_display_function';

const PORT_NAME = PORT_NAMES.OLED_DISPLAY;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'x',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'y',
			type: 'field_number',
			value: 0,
		},
		{
			name: 'display_text',
			text: '..Show Something..',
			type: 'field_input',
		},
		{
			name: 'font',
			options: [
				['1', '0'],
				['2', '1'],
				['3', '2'],
				['4', '3'],
				['5', '4'],
			],
			type: 'field_dropdown',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'Xpos:  %1 Ypos:  %2 Text: %3 FontSz:%4  Port: %5',
	nextStatement: null,
	previousStatement: null,
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const port_dd = block.getFieldValue(dynamicFields.port_dropdown);
	const oled_display_text = block.getFieldValue('display_text');
	const oled_xscroll = '0'; // This is a constant value, as per the original code
	const oled_xpos = block.getFieldValue('x');
	const oled_ypos = block.getFieldValue('y');
	const oled_font = block.getFieldValue('font');
	const oled_invert = '0';
	const oled_render = '1';
	const code = `z" ${oled_display_text}" ${port_dd} c@ 1- 4 / 1+  ${oled_xscroll} ${oled_xpos} ${oled_ypos} ${oled_font} ${oled_invert} ${oled_render} ss_oledwritestring `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
		const portUtils = PortUtils.getInstance();

		//this.appendDummyInput()
		this.appendEndRowInput().appendField(
			portUtils.createPortDropdown(PORT_NAME),
			dynamicFields.port_dropdown,
		);

		this.onchange = ({ type }: Events.Abstract) => {
			if (type === Events.BLOCK_CREATE) {
				portUtils.populateBlockPort(this, PORT_NAME, dynamicFields.port_dropdown);
			}
		};
	},
};
