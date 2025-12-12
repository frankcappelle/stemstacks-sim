import type { Block } from 'blockly';
import { Blocks, type CodeGenerator, FieldDropdown } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { blockType as new_word_blockID } from '@forth-blockly/blocks/words/new-word';

import { $functionWorkspaceRef } from '@forth-state';

/**
 * @blockName My Words
 * @blockDescription Calls/executes a previously defined custom word. Select from available words defined in the workspace.
 *
 * @param {field_dropdown} my_new_word - Dynamic dropdown of available custom words
 *
 * @example
 * // Call a custom word named "blink"
 * _blink
 */

export const blockType = 'my_words';

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: '',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Select a word',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_word = block.getFieldValue('my_new_word');

	if (dropdown_word !== '') {
		return `${dropdown_word.replace(/ /g, '_')} `;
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
		const blockTypes = [new_word_blockID];

		// Process each block type
		blockTypes.forEach((blockType) => {
			const blocks = functionWorkspace.getBlocksByType(blockType);

			blocks.forEach((block: Block) => {
				const name = block.getFieldValue('new_word_name');
				if (name) {
					blocksNAME.push([name, `_${name}`]);
				}
			});
		});

		return blocksNAME;
	},

	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.appendDummyInput()
			.appendField('My Words: ')
			.appendField(new FieldDropdown(this.generateOptions), 'my_new_word');
	},
};
