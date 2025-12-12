import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Note
 * @blockDescription logical representation of a musical note, duration, or octave for a song.
 *
 * @param {field_dropdown} note - Note/Duration/Octave selection
 *   @options ["set Whole Note", "set 3/4 Note", "C", "C#", "D", "Rest", etc.]
 *
 * @example
 * // Select Note C
 * C
 */

export const blockType = 'note_function';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'note',
			options: [
				['set Whole Note', 'o'],
				['set 3/4 Note', 'o|'],
				['set 1/2 Note', '.|'],
				['set 1/4 Note', ".|'"],
				['set 1/8 Note', ".|'"],
				['set 1/16 Note', '.|\"'],
				['set Oct 1', 'OCT1 '],
				['set Oct 2', 'OCT2 '],
				['set Oct 3', 'OCT3 '],
				['set Oct 4', 'OCT4 '],
				['set Oct 5', 'OCT5 '],
				['set Oct 6', 'OCT6 '],
				['C', 'C'],
				['C#', 'C#'],
				['D', 'D'],
				['D#', 'D#'],
				['E', 'E'],
				['F', 'F'],
				['F#', 'F#'],
				['G', 'G'],
				['A', 'A'],
				['A#', 'A#'],
				['B', 'B'],
				['Silence', ' Sil'],
			],
			type: 'field_dropdown',
		},
	],
	colour: COLOR_MAP.GADGET.block,
	helpUrl: '',
	inputsInline: false,
	message0: 'Note:%1',
	nextStatement: ['note'],
	previousStatement: ['note'],
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const note_dd = block.getFieldValue('note');
	const _duration_dd = block.getFieldValue('duration');
	const code = ` ${note_dd} `;
	return code;
};

// Define the block

Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
