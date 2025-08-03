import { type Block, Generator } from 'blockly';

/**
 * Canvas code generator for Blockly blocks.
 * Generates canvas drawing commands as a structured array of command objects.
 */
export const canvasGenerator = new Generator('Canvas');

// Add custom methods to the generator
// @ts-ignore - Adding custom methods to the generator
canvasGenerator.quote_ = (string: string) => JSON.stringify(string);

// Initialize the generator.
canvasGenerator.init = () => {
	// Define your generator init logic here if needed
};

/**
 * Prepend the generated code with a standard header.
 */
canvasGenerator.finish = (code: string): string => {
	// Remove trailing commas which would make the JSON invalid
	code = code.replace(/,\s*$/, '');
	// Return a properly formatted JSON array
	return `[${code}]`;
};

/**
 * Naked values are top-level blocks with no output or previous statement.
 */
canvasGenerator.scrubNakedValue = (line: string): string => line;

/**
 * Common tasks for generating code from blocks.
 */
canvasGenerator.scrub_ = (block: Block, code: string, opt_thisOnly?: boolean): string => {
	const nextBlock = block.nextConnection?.targetBlock();
	if (opt_thisOnly || !nextBlock) {
		return code;
	}

	// If there's a next block, ensure there's a comma between this command and the next
	// First, ensure we don't have a trailing comma already
	const nextCode = canvasGenerator.blockToCode(nextBlock);

	// Ensure we have exactly one comma between commands
	if (code && nextCode) {
		// Remove any existing trailing comma
		code = code.replace(/,\s*$/, '');
		// Add a comma only if both code and nextCode are not empty
		return `${code},${nextCode}`;
	}

	return code + nextCode;
};
