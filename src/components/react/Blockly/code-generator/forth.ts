import { CodeGenerator } from 'blockly';
import type { BlockSvg } from 'blockly/core';

export const forthGenerator = new CodeGenerator('FORTH');

forthGenerator.scrub_ = (block: BlockSvg, code: string, thisOnly: boolean) => {
	const nextBlock = block.nextConnection?.targetBlock();
	if (nextBlock && !thisOnly) {
		return code + forthGenerator.blockToCode(nextBlock);
	}
	return code;
};

// remove the indent from the statement blocks
forthGenerator.INDENT = '';
