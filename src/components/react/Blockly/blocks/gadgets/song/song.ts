import { type Block, Blocks, type CodeGenerator, Events } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { PORT_NAMES, PortUtils } from '@forth-blockly/utils';

/**
 * @blockName Song
 * @blockDescription Defines a song with notes to be played on a speaker connected to the specified port.
 *
 * @param {field_input} new_song_name - Name of the song
 *   @default "My Song"
 *
 * @param {input_statement} notes - Note blocks that make up the song
 *
 * @param {field_dropdown} port_dropdown - Dynamic speaker port selection
 *
 * @example
 * // Define a song named "MySong" with notes
 * : g_MySong forth also music also P1 c@ initTones C4 D4 E4 MUSICCHANNEL ledcDetachPin ;
 */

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
