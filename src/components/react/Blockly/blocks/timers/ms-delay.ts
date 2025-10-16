import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'ms_delay';

export const blockJsonDefinition = {
    args0: [
        {
            name: 'ms_delay',
            type: 'field_number',
            value: 100,
        },
        {
            name: 'NAME',
            type: 'input_dummy',
        },
    ],
    colour: COLOR_MAP.WORDS.block,
    helpUrl: '',
    message0: 'Millisecond Delay: %1 %2',
    nextStatement: ['any'],
    previousStatement: ['any'],
    tooltip: '',
    type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
    const text_my_code = block.getFieldValue('ms_delay');
    const code = `${text_my_code} ms `;
    return code;
};

// Define the block
Blocks[blockType] = {
    init: function () {
        this.jsonInit(blockJsonDefinition);
    },
};
