import { type Block, Blocks, type CodeGenerator } from 'blockly';

import { COLOR_MAP } from '@forth-blockly/themes/colors';
import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

export const blockType = 'write_num_file';

export const blockJsonDefinition = {
    args0: [
 {
      "type": "field_input",
      "name": "FILENAME",
      "text": "test.csv"
    },
    
    {
      "type": "input_dummy",
      "name": "NAME"
    }
  ],
    colour: COLOR_MAP.PRINT.block,
    helpUrl: '',
    message0:
        'Append Number to CSV File %1 %2',
    nextStatement: null,
    previousStatement: null,
    tooltip: '',
    type: blockType,
};

forthGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {
    var code = ` num>$ s" /sd/${block.getFieldValue('FILENAME')}" appendToFile s" ," s" /sd/${block.getFieldValue('FILENAME')}" appendToFile `;
    return code;
};

canvasGenerator.forBlock[blockType] = (block: Block, _generator: CodeGenerator) => {

    // Generate properly formatted individual JSON command strings
    let code = '';
    return code;
};

// Define the block
Blocks[blockType] = {
    init: function () {
        this.jsonInit(blockJsonDefinition);
    },
};
