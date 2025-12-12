import type { Block } from 'blockly';
import { Blocks, type CodeGenerator, FieldDropdown } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { blockType as new_variable_blockID } from '@forth-blockly/blocks/variables/new-variables';

import { $functionWorkspaceRef } from '@forth-state';

/**
 * @blockName Set Variable To
 * @blockDescription Sets a variable to a specific numeric value directly.
 *
 * @param {field_number} VALUE - The value to assign to the variable
 *   @default 0
 *
 * @param {field_dropdown} my_new_variable - Dynamic dropdown of available variables
 *
 * @example
 * // Set variable to 42
 * 42 to _myVar
 */

export const blockType = 'set_variable_to';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'VALUE',
			type: 'field_number',
			value: 0,
		},
	],

	colour: COLOR_MAP.WORDS.block,
	helpUrl: '',
	message0: 'Put %1 into ',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Set Variable Value to ',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	var dropdown_variable = block.getFieldValue('my_new_variable');
	var num_value = block.getFieldValue('VALUE');

	var code = `${num_value} to ${dropdown_variable.replace(/ /g, '_')}`;
	return code;
};

Blocks[blockType] = {
	generateOptions: () => {
		const blocksNAME = [['', '']];
		const functionWorkspace = $functionWorkspaceRef.get();

		if (!functionWorkspace) return blocksNAME;

		// Get all relevant block types in one go
		const blockTypes = [new_variable_blockID];

		// Process each block type
		blockTypes.forEach((blockType) => {
			const blocks = functionWorkspace.getBlocksByType(blockType);

			blocks.forEach((block: Block) => {
				const name = block.getFieldValue('new_variable_name');
				if (name) {
					blocksNAME.push([name, `_${name}`]);
				}
			});
		});

		return blocksNAME;
	},

	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.appendDummyInput().appendField(new FieldDropdown(this.generateOptions), 'my_new_variable');
	},
};
