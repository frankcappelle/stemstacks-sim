import type { Block } from 'blockly';
import { Blocks, type CodeGenerator, FieldDropdown } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import {
	HORIZONTAL_SLIDE_TYPE,
	PUSH_BUTTON_TYPE,
	SLIDE_SWITCH_TYPE,
	TFT_BUTTON_TYPE,
	TOGGLE_BUTTON_TYPE,
	VERTICAL_SLIDE_TYPE,
} from '@forth-blockly/utils';

import { $frameWorkspaceRef } from '@forth-state';

/**
 * @blockName From Widget Dropdown
 * @blockDescription Gets a value from an input widget (buttons, sliders, switches) in the frame workspace. Use this to read user input from TFT interface elements.
 *
 * @param {field_dropdown} get_widget_dropdown - Dynamic dropdown of available input widgets (buttons, sliders, switches)
 *
 * @example
 * // Get value from widget named "hs1"
 * w_hs1
 */

export const blockType = 'get_widget_words_dropdown';

export const dynamicFields = {
	widget_dropdown: 'get_widget_dropdown',
};

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.WIDGET.block,
	helpUrl: '',
	message0: '',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Select a widget from the frame workspace',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_word = block.getFieldValue('get_widget_dropdown');

	if (dropdown_word !== '') {
		return `${dropdown_word} `;
	} else {
		return '';
	}
};

Blocks[blockType] = {
	generateWidgetOptions: () => {
		const blocksNAME = [['', '']];
		const frameWorkspace = $frameWorkspaceRef.get();

		if (!frameWorkspace) return blocksNAME;

		// Get all relevant block types in one go
		const blockTypes = [
			TFT_BUTTON_TYPE,
			TOGGLE_BUTTON_TYPE,
			PUSH_BUTTON_TYPE,
			VERTICAL_SLIDE_TYPE,
			HORIZONTAL_SLIDE_TYPE,
			SLIDE_SWITCH_TYPE,
		];

		// Process each block type
		blockTypes.forEach((blockType) => {
			const blocks = frameWorkspace.getBlocksByType(blockType);

			blocks.forEach((block: Block) => {
				const name = block.getFieldValue('value');
				if (name) {
					blocksNAME.push([name.replace(/ /g, '_'), `w_${name.replace(/ /g, '_')}`]);
				}
			});
		});

		return blocksNAME;
	},

	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.appendDummyInput()
			.appendField('From Widget:')
			.appendField(new FieldDropdown(this.generateWidgetOptions), dynamicFields.widget_dropdown);
	},
};
