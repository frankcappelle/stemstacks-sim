import type { Block } from 'blockly';
import { Blocks, type CodeGenerator, FieldDropdown } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

import { ANALOG_METER_TYPE, GYRO_SCREEN_TYPE, RADAR_SCREEN_TYPE } from '@forth-blockly/utils';

import { $frameWorkspaceRef } from '@forth-state';

/**
 * @blockName To Widget Dropdown
 * @blockDescription Sends a value to an output widget (meters, screens) in the frame workspace. Use this to update display elements like analog meters and radar screens.
 *
 * @param {field_dropdown} set_widget_dropdown - Dynamic dropdown of available output widgets (meters, screens)
 *
 * @example
 * // Send value to analog meter named "M1"
 * w_M1
 */

export const blockType = 'set_widget_words_dropdown';

export const dynamicFields = {
	widget_dropdown: 'set_widget_dropdown',
};

export const blockJsonDefinition = {
	args0: [],
	colour: COLOR_MAP.WIDGET.block,
	helpUrl: '',
	message0: '',
	nextStatement: ['any'],
	previousStatement: ['any'],
	tooltip: 'Select a INPUT widget from the frame workspace',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const dropdown_word = block.getFieldValue('set_widget_dropdown');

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
		const blockTypes = [ANALOG_METER_TYPE, RADAR_SCREEN_TYPE, GYRO_SCREEN_TYPE];

		// Process each block type
		blockTypes.forEach((blockType) => {
			const blocks = frameWorkspace.getBlocksByType(blockType);

			blocks.forEach((block: Block) => {
				const name = block.getFieldValue('value');
				if (name) {
					blocksNAME.push([name, `w_${name.replace(/ /g, '_')}`]);
				}
			});
		});

		return blocksNAME;
	},

	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.appendDummyInput()
			.appendField('To Widget:')
			.appendField(new FieldDropdown(this.generateWidgetOptions), dynamicFields.widget_dropdown);
	},
};
