import type { Block } from 'blockly';
import { Blocks, type CodeGenerator, FieldDropdown } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { blockType as new_string_variable_blockID } from '@forth-blockly/blocks/variables/new-string-variables';
import { blockType as new_string_variable_to_blockID } from '@forth-blockly/blocks/variables/new-string-variables-to';

import { $functionWorkspaceRef } from '@forth-state';

/**
 * @blockName Set String Variable
 * @blockDescription Stores a string value from the stack into a selected string variable.
 *
 * @param {field_dropdown} my_new_string_variable - Dynamic dropdown of available string variables
 *
 * @example
 * // Store stack string in variable
 * to $myString
 */

export const blockType = 'new_string_variables_to';

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: '',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Select a variable',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	var dropdown_variable = block.getFieldValue('my_new_string_variable');
	var code = `to $${dropdown_variable} `;
	return code;
};

Blocks[blockType] = {
	generateOptions: () => {
		const blocksNAME = [['', '']];
		const functionWorkspace = $functionWorkspaceRef.get();

		if (!functionWorkspace) return blocksNAME;

		// Get all relevant block types in one go
		const blockTypes = [new_string_variable_blockID, new_string_variable_to_blockID];

		// Process each block type
		blockTypes.forEach((blockType) => {
			const blocks = functionWorkspace.getBlocksByType(blockType);

			blocks.forEach((block: Block) => {
				const name = block.getFieldValue('new_string_variable_name');
				if (name) {
					blocksNAME.push([name, `${name}`]);
				}
			});
		});

		return blocksNAME;
	},

	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.appendDummyInput()
			.appendField('To String: ')
			.appendField(new FieldDropdown(this.generateOptions), 'my_new_string_variable');
	},
};
