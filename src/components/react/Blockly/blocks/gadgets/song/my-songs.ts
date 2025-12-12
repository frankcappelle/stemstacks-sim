import type { Block } from 'blockly';
import { Blocks, type CodeGenerator, FieldDropdown } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { blockType as song_function_blockID } from '@forth-blockly/blocks/gadgets/song/song';

import { $functionWorkspaceRef } from '@forth-state';

/**
 * @blockName My Songs
 * @blockDescription Selects and plays a user-defined song.
 *
 * @param {field_dropdown} my_new_song - Dynamic list of available songs
 *
 * @example
 * // Play selected song "MySong"
 * g_MySong
 */

export const blockType = 'my_songs';

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	message0: '',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Select a word',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_word = block.getFieldValue('my_new_song');

	if (dropdown_word !== '') {
		return `${dropdown_word} `;
	} else {
		return '';
	}
};

Blocks[blockType] = {
	generateOptions: () => {
		const blocksNAME = [['', '']];
		const functionWorkspace = $functionWorkspaceRef.get();

		if (!functionWorkspace) return blocksNAME;

		// Get all relevant block types in one go
		const blockTypes = [song_function_blockID];

		// Process each block type
		blockTypes.forEach((blockType) => {
			const blocks = functionWorkspace.getBlocksByType(blockType);

			blocks.forEach((block: Block) => {
				const name = block.getFieldValue('new_song_name');
				if (name) {
					blocksNAME.push([name.replace(/ /g, '_'), `g_${name.replace(/ /g, '_')}`]);
				}
			});
		});

		return blocksNAME;
	},

	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.appendDummyInput()
			.appendField('My Songs: ')
			.appendField(new FieldDropdown(this.generateOptions), 'my_new_song');
	},
};
