import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName Function Setup
 * @blockDescription The main program structure block containing Setup and Loop sections. Setup runs once at start, Loop runs continuously.
 *
 * @param {input_statement} setup - Blocks that run once when the program starts
 *
 * @param {input_statement} loop - Blocks that run repeatedly in an infinite loop
 *
 * @example
 * // Main program with setup and loop
 * : main setup_code begin loop_code KEY? if init_ports EXIT THEN again ;
 */

export const blockType = 'function_setup';

export const blockJsonDefinition = {
	args0: [
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			check: ['setup', 'any'],
			name: 'setup',
			type: 'input_statement',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
		{
			check: ['any'],
			name: 'loop',
			type: 'input_statement',
		},
		{
			name: 'NAME',
			type: 'input_dummy',
		},
	],
	colour: 225,
	helpUrl: '',
	inputsInline: false,
	message0: 'Setup  %1 %2 %3 Loop %4 %5 %6',
	tooltip: '',
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator): string => {
	const statement_setup: string = generator.statementToCode(block, 'setup');
	const statement_loop: string = generator.statementToCode(block, 'loop');

	const code = `: main ${statement_setup} begin ${statement_loop} KEY? if init_ports EXIT THEN again ;\n `;

	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
		this.setDeletable(false);
		this.setMovable(false);
	},
};
