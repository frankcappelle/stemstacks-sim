import type { Block } from 'blockly';
import { Blocks, type CodeGenerator, FieldDropdown } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { blockType as new_variable_blockID } from '@forth-blockly/blocks/variables/new-variables';

import { $functionWorkspaceRef } from '@forth-state';

/**
 * @blockName Get Variable
 * @blockDescription Copies the value of a variable to the top of the stack (TOS). The variable's value remains unchanged.
 *
 * @param {field_dropdown} my_new_variable - Dynamic dropdown of available variables
 *
 * @example
 * // Copy variable value to stack
 * _myVar
 */

export const blockType = 'get_variable';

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
	var dropdown_variable = block.getFieldValue('my_new_variable');
	var code = ` ${dropdown_variable.replace(/ /g, '_')} `;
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
		this.appendDummyInput()
			.appendField('Copy ')
			.appendField(new FieldDropdown(this.generateOptions), 'my_new_variable')
			.appendField('Value to TOS');
	},
};
