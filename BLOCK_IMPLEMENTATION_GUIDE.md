# Block Definition Implementation Guide

This guide explains how to create, define, and document new blocks for the StemStacks platform.

## 1. Block Structure

Blocks are located in `src/components/react/Blockly/blocks/[category]`. Each block is a TypeScript file that exports its identity, JSON definition, and Forth code generator.

### Example Template (`my-block.ts`)

```typescript
import { type Block, Blocks, type CodeGenerator } from 'blockly';
import { forthGenerator } from '@forth-blockly/code-generator';

/**
 * @blockName My New Block
 * @blockDescription Explains what this block does for the help system.
 * @param {input_value} INPUT_NAME - Description of the input
 */

export const blockType = 'my_block_type';

export const blockJsonDefinition = {
    type: blockType,
    message0: 'do something with %1',
    args0: [
        {
            type: 'input_value',
            name: 'INPUT_NAME',
            check: 'Number'
        }
    ],
    previousStatement: null,
    nextStatement: null,
    colour: 230,
    tooltip: 'Optional tooltip',
    helpUrl: 'https://stemstacks.org/help/?search=my_block_type'
};

// 2. Code Generation
forthGenerator.forBlock[blockType] = (block: Block, generator: CodeGenerator) => {
    const input = generator.valueToCode(block, 'INPUT_NAME', 0) || '0';
    return `${input} MY_FORTH_COMMAND `;
};

// 3. Definition
Blocks[blockType] = {
    init: function () {
        this.jsonInit(blockJsonDefinition);
    },
};
```

## 2. JSDoc Metadata

The documentation generator relies on specific JSDoc tags to populate the help site and CSV:

- `@blockName`: The human-readable name of the block.
- `@blockDescription`: A concise explanation of the block's function.
- `@param`: Describes inputs (used for internal documentation).
- `@example`: Shows how the block translates to Forth code.

## 3. Registering the Block

After creating the file, you must:
1. Export it from the category's `index.ts`.
2. Ensure the category is included in the toolbox configurations:
   - `src/components/react/Blockly/config/frame.ts` (for Design view)
   - `src/components/react/Blockly/config/function.ts` (for Build view)

## 4. Documentation & Icon Generation

To sync your new block with the help site and update the image in the help definitions:

1. Run the documentation script:
   ```bash
   npm run docs:generate
   ```
2. This script will:
   - Generate an MDX file in `src/content/docs/blocks/`.
   - Use Playwright to capture a clean PNG image of the block.
   - Automatically update `Help Page/block_help_populated.csv` with the new image URL and description.

## 5. Best Practices

- **Unique Types**: Ensure `blockType` is unique across the entire project.
- **Color Constants**: Use colors defined in `@forth-blockly/themes/colors` for category consistency.
- **Statement Connections**: Most blocks should have `previousStatement` and `nextStatement` set to `null` or `['any']` unless they are terminal blocks.
