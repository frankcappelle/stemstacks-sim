import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'get_ms_ticks';

export const blockJsonDefinition = {
    args0: [
        {
            name: 'NAME',
            type: 'input_dummy',
        },
    ],
    colour: COLOR_MAP.WORDS.block,
    helpUrl: '',
    message0: 'Get Millisecond Ticks %1',
    nextStatement: ['any'],
    previousStatement: ['any'],
    tooltip: '',
    type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
    const ms_ticks = block.getFieldValue('ms_ticks');
    const code = ` MS-Ticks `;
    return code;
};

// Define the block
Blocks[blockType] = {
    init: function () {
        this.jsonInit(blockJsonDefinition);
    },
};
