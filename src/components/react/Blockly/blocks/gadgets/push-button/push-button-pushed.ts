import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'push_button_pushed';

export const blockJsonDefinition = {
	args0: [
		
    {
      "type": "input_dummy",
      "name": "PUSHED?"
    }
	],
	colour: COLOR_MAP.GADGET.block,
	message0: 'Push Button Pushed? %1 ',
	nextStatement: null,
	previousStatement: null,
	type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
	const code = ` 0 = `;
	return code;
};

// Define the block
Blocks[blockType] = {
	init: function () {
		this.jsonInit(blockJsonDefinition);
	},
};
