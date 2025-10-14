import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

export const blockType = 'song_function';

const PORT_NAME = PORT_NAMES.SPEAKER;

export const dynamicFields = {
	port_dropdown: 'port_dropdown',
};

export const blockJsonDefinition = {
	args0: [
		{
			name: 'new_song_name',
			text: 'My Song',
			type: 'field_input',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			check: 'note',
			name: 'notes',
			type: 'input_statement',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	message0: 'Song Name:%1%2Notes:%3',
	nextStatement: ['dictionary', 'setup'],
	previousStatement: ['dictionary', 'setup'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
	const songName = block.getFieldValue('new_song_name').replace(/ /g, '_');
	const songnotes = generator.statementToCode(block, 'notes');
	const dropdown_ddgc = block.getFieldValue(dynamicFields.port_dropdown);
	const code = `: g_${songName} forth also music also ${dropdown_ddgc} c@ initTones  ${songnotes} MUSICCHANNEL ledcDetachPin ;\r `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
		const portUtils = PortUtils.getInstance();

		this.appendDummyInput()
			//this.appendEndRowInput()
			.appendField('on Speaker Port')
			.appendField(portUtils.createPortDropdown(PORT_NAME), dynamicFields.port_dropdown);

		this.onchange = ({ type }: Events.Abstract) => {
			if (type === Events.BLOCK_CREATE) {
				portUtils.populateBlockPort(this, PORT_NAME, dynamicFields.port_dropdown);
			}
		};
	},
};
