import { existsSync } from 'fs';
import { mkdir, readdir, readFile, rm, writeFile } from 'fs/promises';
import { basename, dirname, join, relative } from 'path';

import { generateBlockImages } from './generate-block-images';

const BLOCKS_DIR = 'src/components/react/Blockly/blocks';
const DOCS_DIR = 'src/content/docs/blocks';

interface BlockField {
	name: string;
	type: string;
	[key: string]: unknown;
}

interface ParamDoc {
	name: string;
	type: string;
	description?: string;
	range?: { min?: number; max?: number };
	step?: number;
	defaultValue?: string | number;
	options?: Array<{ label: string; value: string }>;
}

interface JSDocDocumentation {
	blockName?: string;
	description?: string;
	params?: Map<string, ParamDoc>;
	examples?: string[];
	customTags?: Map<string, string[]>;
}

interface BlockInfo {
	blockType: string;
	blockJsonDefinition: {
		message0?: string;
		tooltip?: string;
		helpUrl?: string;
		args0?: BlockField[];
		colour?: string | number;
		nextStatement?: string[] | null;
		previousStatement?: string[] | null;
		inputsInline?: boolean;
		[key: string]: unknown;
	};
	forthGenerator?: string;
	canvasGenerator?: string;
	category: string;
	filePath: string;
	fileName: string;
	jsdoc?: JSDocDocumentation;
	imagePath?: string;
}

/**
 * Recursively find all TypeScript block files
 */
async function findBlockFiles(dir: string, baseDir: string = dir): Promise<string[]> {
	const files: string[] = [];
	const entries = await readdir(dir, { withFileTypes: true });

	for (const entry of entries) {
		const fullPath = join(dir, entry.name);
		const relativePath = relative(baseDir, fullPath);

		// Skip index.ts, _images.ts, and docs folder
		if (
			entry.name === 'index.ts' ||
			entry.name === '_images.ts' ||
			entry.name === 'docs' ||
			entry.name.startsWith('.')
		) {
			continue;
		}

		if (entry.isDirectory()) {
			const subFiles = await findBlockFiles(fullPath, baseDir);
			files.push(...subFiles);
		} else if (entry.isFile() && entry.name.endsWith('.ts')) {
			files.push(fullPath);
		}
	}

	return files;
}

/**
 * Extract blockType from file content
 */
function extractBlockType(content: string): string | null {
	const match = content.match(/export\s+const\s+blockType\s*=\s*['"]([^'"]+)['"]/);
	return match ? match[1] : null;
}

/**
 * Extract JSDoc comments from file content
 */
function extractJSDocComments(content: string): JSDocDocumentation | null {
	// Find JSDoc comment block before export const blockType
	const blockTypeMatch = content.match(/export\s+const\s+blockType/);
	if (!blockTypeMatch) return null;

	const blockTypeIndex = blockTypeMatch.index || 0;

	// Look backwards for JSDoc comment (/** ... */)
	let jsdocStart = -1;
	let jsdocEnd = -1;

	// Find the closing */ before blockType
	for (let i = blockTypeIndex - 1; i >= 0; i--) {
		if (content.substring(i, i + 2) === '*/') {
			jsdocEnd = i + 2;
			// Look backwards for /**
			for (let j = i - 1; j >= 0; j--) {
				if (content.substring(j, j + 3) === '/**') {
					jsdocStart = j;
					break;
				}
			}
			break;
		}
	}

	if (jsdocStart === -1 || jsdocEnd === -1) return null;

	const jsdocContent = content.substring(jsdocStart + 3, jsdocEnd - 2);
	const lines = jsdocContent.split('\n').map((line) => line.replace(/^\s*\*\s?/, '').trim());

	const result: JSDocDocumentation = {
		customTags: new Map(),
		examples: [],
		params: new Map(),
	};

	let currentParam: ParamDoc | null = null;
	let currentExample: string[] = [];
	let currentDescription: string[] = [];
	let inExample = false;
	let inParam = false;
	let inDescription = false;

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];

		// Parse @blockName
		if (line.startsWith('@blockName')) {
			result.blockName = line.substring('@blockName'.length).trim();
			continue;
		}

		// Parse @blockDescription (multiline support)
		if (line.startsWith('@blockDescription')) {
			// Save any previous description if exists
			if (inDescription && currentDescription.length > 0) {
				result.description = currentDescription.join('  \n');
				currentDescription = [];
			}
			inDescription = true;
			// Get the inline description text if present
			const descText = line.substring('@blockDescription'.length).trim();
			if (descText) {
				currentDescription.push(descText);
			}
			continue;
		}

		// Collect description lines (continue until we hit another tag)
		if (inDescription) {
			if (line.startsWith('@')) {
				// End of description, start of new tag
				if (currentDescription.length > 0) {
					result.description = currentDescription.join('  \n');
					currentDescription = [];
				}
				inDescription = false;
				// Don't continue - let the line be processed by other handlers
			} else if (line !== '' || currentDescription.length > 0) {
				// Include non-empty lines or empty lines if we already have content
				currentDescription.push(line);
				continue;
			} else {
				continue;
			}
		}

		// Parse @param
		if (line.startsWith('@param')) {
			// Save previous param if exists
			if (currentParam) {
				result.params!.set(currentParam.name, currentParam);
			}

			// Parse @param {type} name - description
			const paramMatch = line.match(/@param\s+\{([^}]+)\}\s+(\w+)\s*-\s*(.*)/);
			if (paramMatch) {
				currentParam = {
					description: paramMatch[3] || undefined,
					name: paramMatch[2],
					type: paramMatch[1],
				};
				inParam = true;
				continue;
			}
		}

		// Parse nested param tags
		if (inParam && currentParam) {
			// @range min-max or @range min to max
			if (line.startsWith('@range')) {
				const rangeMatch = line.match(/@range\s+(\d+)\s*(?:-|to)\s*(\d+)/);
				if (rangeMatch) {
					currentParam.range = {
						max: Number(rangeMatch[2]),
						min: Number(rangeMatch[1]),
					};
				}
				continue;
			}

			// @step value
			if (line.startsWith('@step')) {
				const stepMatch = line.match(/@step\s+(\d+)/);
				if (stepMatch) {
					currentParam.step = Number(stepMatch[1]);
				}
				continue;
			}

			// @default value
			if (line.startsWith('@default')) {
				const defaultMatch = line.match(/@default\s+(.+)/);
				if (defaultMatch) {
					const defaultValue = defaultMatch[1].trim();
					// Try to parse as number, otherwise keep as string
					const numValue = Number(defaultValue);
					currentParam.defaultValue = isNaN(numValue)
						? defaultValue.replace(/['"]/g, '')
						: numValue;
				}
				continue;
			}

			// @options label1:value1, label2:value2
			if (line.startsWith('@options')) {
				const optionsMatch = line.match(/@options\s+(.+)/);
				if (optionsMatch) {
					const optionsStr = optionsMatch[1];
					const options: Array<{ label: string; value: string }> = [];

					// Parse comma-separated options
					const optionPairs = optionsStr.split(',').map((s) => s.trim());
					for (const pair of optionPairs) {
						const [label, value] = pair.split(':').map((s) => s.trim());
						if (label && value) {
							options.push({ label, value });
						}
					}

					if (options.length > 0) {
						currentParam.options = options;
					}
				}
				continue;
			}

			// If we hit another tag or empty line, end current param
			if (line.startsWith('@') || line === '') {
				result.params!.set(currentParam.name, currentParam);
				currentParam = null;
				inParam = false;
			}
		}

		// Parse @example
		if (line.startsWith('@example')) {
			// Save previous example if exists
			if (inExample && currentExample.length > 0) {
				result.examples!.push(currentExample.join('\n'));
				currentExample = [];
			}
			inExample = true;
			// Check if there's inline example text
			const exampleText = line.substring('@example'.length).trim();
			if (exampleText) {
				currentExample.push(exampleText);
			}
			continue;
		}

		// Collect example lines
		if (inExample) {
			if (line.startsWith('@') && !line.startsWith('@example')) {
				// End of example, start of new tag
				if (currentExample.length > 0) {
					result.examples!.push(currentExample.join('\n'));
					currentExample = [];
				}
				inExample = false;
			} else if (line !== '' || currentExample.length > 0) {
				// Include empty lines if we already have content (preserves formatting)
				currentExample.push(line);
			}
		}

		// Parse other custom tags (extensible)
		if (
			line.startsWith('@') &&
			!line.startsWith('@param') &&
			!line.startsWith('@example') &&
			!line.startsWith('@blockDescription')
		) {
			const tagMatch = line.match(/@(\w+)\s+(.+)/);
			if (tagMatch) {
				const tagName = tagMatch[1];
				const tagValue = tagMatch[2];
				if (!result.customTags) {
					result.customTags = new Map();
				}
				if (!result.customTags.has(tagName)) {
					result.customTags.set(tagName, []);
				}
				result.customTags.get(tagName)!.push(tagValue);
			}
		}
	}

	// Save last param if exists
	if (currentParam) {
		result.params!.set(currentParam.name, currentParam);
	}

	// Save last example if exists
	if (inExample && currentExample.length > 0) {
		result.examples!.push(currentExample.join('\n'));
	}

	// Save last description if exists
	if (inDescription && currentDescription.length > 0) {
		result.description = currentDescription.join('  \n');
	}

	// Return null if no documentation found (require at least blockName or description)
	if (
		!result.blockName &&
		!result.description &&
		result.params!.size === 0 &&
		result.examples!.length === 0
	) {
		return null;
	}

	return result;
}

/**
 * Extract blockJsonDefinition from file content
 */
function extractBlockJsonDefinition(content: string): Record<string, unknown> | null {
	// Find the blockJsonDefinition object
	const startMatch = content.indexOf('export const blockJsonDefinition =');
	if (startMatch === -1) return null;

	let depth = 0;
	let start = startMatch;
	let inString = false;
	let stringChar = '';
	let i = startMatch;

	// Find the opening brace
	while (i < content.length && content[i] !== '{') {
		i++;
	}
	if (i >= content.length) return null;

	start = i;
	depth = 1;
	i++;

	// Find the matching closing brace
	while (i < content.length && depth > 0) {
		const char = content[i];
		const prevChar = i > 0 ? content[i - 1] : '';

		if (!inString) {
			if (char === '"' || char === "'" || char === '`') {
				inString = true;
				stringChar = char;
			} else if (char === '{') {
				depth++;
			} else if (char === '}') {
				depth--;
			}
		} else {
			if (char === stringChar && prevChar !== '\\') {
				inString = false;
			}
		}
		i++;
	}

	if (depth !== 0) return null;

	const jsonStr = content.substring(start, i);
	try {
		// Replace single quotes with double quotes for JSON parsing
		// This is a simplified approach - in production you might want a more robust parser
		const jsonLike = jsonStr
			.replace(/([{,]\s*)([a-zA-Z_$][a-zA-Z0-9_$]*)\s*:/g, '$1"$2":')
			.replace(/:(\s*)'([^']*)'(\s*[,}])/g, ':$1"$2"$3')
			.replace(/:(\s*)([0-9]+\.?[0-9]*)(\s*[,}])/g, ':$1$2$3')
			.replace(/:(\s*)(true|false|null)(\s*[,}])/g, ':$1$2$3')
			.replace(/:(\s*)\[(.*?)\](\s*[,}])/g, (match, p1, p2, p3) => {
				// Handle arrays
				const arrayContent = p2.replace(/'/g, '"').replace(/([a-zA-Z_$][a-zA-Z0-9_$]*)/g, '"$1"');
				return `:${p1}[${arrayContent}]${p3}`;
			});

		return JSON.parse(jsonLike) as Record<string, unknown>;
	} catch (error) {
		// Fallback: try to extract key fields manually
		return extractBlockJsonDefinitionFallback(content);
	}
}

/**
 * Fallback method to extract blockJsonDefinition fields using regex
 */
function extractBlockJsonDefinitionFallback(content: string): Record<string, unknown> {
	const result: Record<string, unknown> = {};

	// Extract message0
	const message0Match = content.match(/message0:\s*['"]([^'"]+)['"]/);
	if (message0Match) result.message0 = message0Match[1];

	// Extract tooltip
	const tooltipMatch = content.match(/tooltip:\s*['"]([^'"]+)['"]/);
	if (tooltipMatch) result.tooltip = tooltipMatch[1];

	// Extract helpUrl
	const helpUrlMatch = content.match(/helpUrl:\s*['"]([^'"]*)['"]/);
	if (helpUrlMatch) result.helpUrl = helpUrlMatch[1];

	// Extract colour
	const colourMatch = content.match(/colour:\s*([^,}\n]+)/);
	if (colourMatch) {
		const colourStr = colourMatch[1].trim();
		if (colourStr.startsWith('COLOR_MAP')) {
			result.colour = colourStr;
		} else if (!isNaN(Number(colourStr))) {
			result.colour = Number(colourStr);
		} else {
			result.colour = colourStr.replace(/['"]/g, '');
		}
	}

	// Extract nextStatement
	const nextStatementMatch = content.match(/nextStatement:\s*(\[[^\]]+\]|null)/);
	if (nextStatementMatch) {
		try {
			result.nextStatement = JSON.parse(nextStatementMatch[1].replace(/'/g, '"'));
		} catch {
			result.nextStatement = nextStatementMatch[1];
		}
	}

	// Extract previousStatement
	const prevStatementMatch = content.match(/previousStatement:\s*(\[[^\]]+\]|null)/);
	if (prevStatementMatch) {
		try {
			result.previousStatement = JSON.parse(prevStatementMatch[1].replace(/'/g, '"'));
		} catch {
			result.previousStatement = prevStatementMatch[1];
		}
	}

	// Extract inputsInline
	const inputsInlineMatch = content.match(/inputsInline:\s*(true|false)/);
	if (inputsInlineMatch) {
		result.inputsInline = inputsInlineMatch[1] === 'true';
	}

	// Extract args0 array - try to parse individual field objects
	const args0Start = content.indexOf('args0:');
	if (args0Start !== -1) {
		// Find the opening bracket
		let bracketPos = args0Start;
		while (bracketPos < content.length && content[bracketPos] !== '[') {
			bracketPos++;
		}
		if (bracketPos < content.length) {
			// Try to extract the array content
			let depth = 0;
			let inString = false;
			let stringChar = '';
			const start = bracketPos;
			let i = bracketPos;

			while (i < content.length) {
				const char = content[i];
				const prevChar = i > 0 ? content[i - 1] : '';

				if (!inString) {
					if (char === '"' || char === "'" || char === '`') {
						inString = true;
						stringChar = char;
					} else if (char === '[' || char === '{') {
						depth++;
					} else if (char === ']' || char === '}') {
						depth--;
						if (depth === 0 && char === ']') {
							break;
						}
					}
				} else {
					if (char === stringChar && prevChar !== '\\') {
						inString = false;
					}
				}
				i++;
			}

			if (depth === 0) {
				const arrayContent = content.substring(start + 1, i);
				// Try to extract field objects using regex
				const fieldMatches = arrayContent.matchAll(/\{([^}]+)\}/g);
				const fields: BlockField[] = [];

				for (const match of fieldMatches) {
					const fieldContent = match[1];
					const field: BlockField = {} as BlockField;

					// Extract name
					const nameMatch = fieldContent.match(/name:\s*['"]([^'"]+)['"]/);
					if (nameMatch) field.name = nameMatch[1];

					// Extract type
					const typeMatch = fieldContent.match(/type:\s*['"]([^'"]+)['"]/);
					if (typeMatch) field.type = typeMatch[1];

					// Extract other common properties
					const textMatch = fieldContent.match(/text:\s*['"]([^'"]+)['"]/);
					if (textMatch) field.text = textMatch[1];

					const valueMatch = fieldContent.match(/value:\s*([^,}\n]+)/);
					if (valueMatch) {
						const val = valueMatch[1].trim();
						if (!isNaN(Number(val))) {
							field.value = Number(val);
						} else {
							field.value = val.replace(/['"]/g, '');
						}
					}

					const minMatch = fieldContent.match(/min:\s*([^,}\n]+)/);
					if (minMatch) field.min = Number(minMatch[1].trim());

					const maxMatch = fieldContent.match(/max:\s*([^,}\n]+)/);
					if (maxMatch) field.max = Number(maxMatch[1].trim());

					const stepMatch = fieldContent.match(/step:\s*([^,}\n]+)/);
					if (stepMatch) field.step = Number(stepMatch[1].trim());

					// Extract options for dropdown
					const optionsMatch = fieldContent.match(/options:\s*\[/);
					if (optionsMatch) {
						const optionsStart = fieldContent.indexOf('[', optionsMatch.index || 0);
						let optDepth = 0;
						let optInString = false;
						let optStringChar = '';
						let optI = optionsStart;

						while (optI < fieldContent.length) {
							const char = fieldContent[optI];
							const prevChar = optI > 0 ? fieldContent[optI - 1] : '';

							if (!optInString) {
								if (char === '"' || char === "'") {
									optInString = true;
									optStringChar = char;
								} else if (char === '[') {
									optDepth++;
								} else if (char === ']') {
									optDepth--;
									if (optDepth === 0) break;
								}
							} else {
								if (char === optStringChar && prevChar !== '\\') {
									optInString = false;
								}
							}
							optI++;
						}

						if (optDepth === 0) {
							const optionsStr = fieldContent.substring(optionsStart, optI + 1);
							try {
								const optionsJson = optionsStr.replace(/'/g, '"');
								field.options = JSON.parse(optionsJson);
							} catch {
								// Ignore parse errors
							}
						}
					}

					if (field.name && field.type) {
						fields.push(field);
					}
				}

				if (fields.length > 0) {
					result.args0 = fields;
				}
			}
		}
	}

	return result;
}

/**
 * Extract code generator function
 */
function extractCodeGenerator(content: string, generatorType: 'forth' | 'canvas'): string | null {
	const pattern =
		generatorType === 'forth'
			? /forthGenerator\.forBlock\[blockType\]\s*=\s*\([^)]*\)\s*=>\s*\{([^}]+(?:\{[^}]*\}[^}]*)*)\}/
			: /canvasGenerator\.forBlock\[blockType\]\s*=\s*\([^)]*\)\s*=>\s*\{([^}]+(?:\{[^}]*\}[^}]*)*)\}/;

	const match = content.match(pattern);
	if (!match) return null;

	// Try to extract the return statement
	const returnMatch = match[1].match(/return\s+([^;]+);/);
	if (returnMatch) {
		return returnMatch[1].trim();
	}

	return match[1].trim();
}

/**
 * Parse a block file and extract block information
 */
async function parseBlockFile(filePath: string, blocksDir: string): Promise<BlockInfo | null> {
	const content = await readFile(filePath, 'utf-8');

	const blockType = extractBlockType(content);
	if (!blockType) return null;

	const blockJsonDefinition = extractBlockJsonDefinition(content);
	if (!blockJsonDefinition) return null;

	const forthGenerator = extractCodeGenerator(content, 'forth') || undefined;
	const canvasGenerator = extractCodeGenerator(content, 'canvas') || undefined;

	// Extract JSDoc documentation
	const jsdoc = extractJSDocComments(content) || undefined;

	// Determine category from folder structure
	const relativePath = relative(blocksDir, filePath);
	const pathParts = dirname(relativePath)
		.split(/[/\\]/)
		.filter((p) => p);
	const category = pathParts.length > 0 ? pathParts[pathParts.length - 1] : 'root';

	const fileName = basename(filePath, '.ts');

	return {
		blockJsonDefinition: blockJsonDefinition as BlockInfo['blockJsonDefinition'],
		blockType,
		canvasGenerator,
		category,
		fileName,
		filePath,
		forthGenerator,
		jsdoc,
	};
}

/**
 * Convert blockType to a readable title
 */
function formatBlockTitle(blockType: string): string {
	return blockType
		.split('_')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
}

/**
 * Generate MDX documentation for a block (JSDoc only, Starlight components)
 */
function generateMarkdown(block: BlockInfo): string | null {
	const { jsdoc } = block;

	// Only generate documentation if JSDoc is present
	if (!jsdoc) {
		return null;
	}

	// Require at least blockName or description
	if (!jsdoc.blockName && !jsdoc.description) {
		return null;
	}

	const md: string[] = [];

	// Frontmatter with title from @blockName (must be first)
	const title = jsdoc.blockName || formatBlockTitle(block.blockType);
	md.push('---');
	md.push(`title: ${title}`);
	md.push('---');
	md.push('');

	// Check if we need Starlight components
	const paramsArray = jsdoc.params ? Array.from(jsdoc.params.values()) : [];
	const hasParams = paramsArray.length > 0;
	const hasExamples = jsdoc.examples && jsdoc.examples.length > 0;
	const hasImage = !!block.imagePath;

	// Add Image import from astro:assets if we have an image
	if (hasImage) {
		md.push(`import { Image } from "astro:assets";`);
		// Import the image file - imagePath is like "./block_type.png"
		const imageFileName = block.imagePath!.replace('./', '');
		md.push(`import blockImage from "./${imageFileName}";`);
		md.push('');
	}

	// Add Starlight component imports if needed
	const needsStarlightImports = hasParams || hasExamples;
	if (needsStarlightImports) {
		const imports: string[] = [];
		if (hasParams) {
			imports.push('CardGrid', 'Card');
		}
		if (hasExamples) {
			imports.push('Tabs', 'TabItem');
		}
		md.push(`import { ${imports.join(', ')} } from "@astrojs/starlight/components";`);
		md.push('');
	}

	// Description from @blockDescription
	if (jsdoc.description) {
		md.push(jsdoc.description);
		md.push('');
	}

	// Block preview image using Image component
	if (block.imagePath) {
		md.push('## Preview');
		md.push('');
		md.push(`<Image src={blockImage} alt="${title} block" />`);
		md.push('');
	}

	// Parameters from @param tags using Starlight components
	if (jsdoc.params && jsdoc.params.size > 0) {
		md.push('## Parameters');
		md.push('');

		// Always use CardGrid format for parameters
		md.push('<CardGrid cols={2}>');

		for (const paramDoc of paramsArray) {
			md.push(`  <Card title="${paramDoc.name}" icon="setting">`);

			if (paramDoc.description) {
				md.push('    ' + paramDoc.description);
				md.push('');
			}

			md.push('    - **Type:** `' + paramDoc.type + '`');

			if (paramDoc.range) {
				const rangeStr =
					paramDoc.range.min !== undefined && paramDoc.range.max !== undefined
						? `${paramDoc.range.min} - ${paramDoc.range.max}`
						: paramDoc.range.min !== undefined
							? `min: ${paramDoc.range.min}`
							: `max: ${paramDoc.range.max}`;
				md.push('    - **Range:** ' + rangeStr);
			}

			if (paramDoc.step !== undefined) {
				md.push('    - **Step:** ' + paramDoc.step);
			}

			if (paramDoc.defaultValue !== undefined) {
				md.push('    - **Default:** `' + String(paramDoc.defaultValue) + '`');
			}

			if (paramDoc.options && paramDoc.options.length > 0) {
				const optionsList = paramDoc.options
					.map((opt) => `\`${opt.label}\` (\`${opt.value}\`)`)
					.join(', ');
				md.push('    - **Options:** ' + optionsList);
			}

			md.push('  </Card>');
		}

		md.push('</CardGrid>');
		md.push('');
	}

	// Examples from @example tags using Starlight Tabs component
	if (jsdoc.examples && jsdoc.examples.length > 0) {
		md.push('## Examples');
		md.push('');

		// Always use Tabs format for examples
		md.push('<Tabs>');

		for (let i = 0; i < jsdoc.examples.length; i++) {
			const example = jsdoc.examples[i].trim();
			md.push(`  <TabItem label="Example ${i + 1}">`);
			md.push('    ```js');
			// Preserve the example as-is, just indent it
			const code = example
				.split('\n')
				.map((line) => '    ' + line)
				.join('\n');
			md.push(code);
			md.push('    ```');
			md.push('  </TabItem>');
		}

		md.push('</Tabs>');
		md.push('');
	}

	return md.join('\n');
}

/**
 * Clean up docs directory (only removes MDX files, preserves images)
 */
async function cleanupDocsDir() {
	if (existsSync(DOCS_DIR)) {
		// Recursively delete only MDX files, preserve PNG images
		await deleteFilesRecursive(DOCS_DIR, '.mdx');
	}
	await mkdir(DOCS_DIR, { recursive: true });
}

/**
 * Recursively delete files with a specific extension
 */
async function deleteFilesRecursive(dir: string, extension: string) {
	const entries = await readdir(dir, { withFileTypes: true });

	for (const entry of entries) {
		const fullPath = join(dir, entry.name);
		if (entry.isDirectory()) {
			await deleteFilesRecursive(fullPath, extension);
			// Remove empty directories
			const remaining = await readdir(fullPath);
			if (remaining.length === 0) {
				try {
					await rm(fullPath, { recursive: true });
				} catch (e) {
					console.warn(`Could not remove empty directory ${fullPath}: ${e}`);
				}
			}
		} else if (entry.isFile() && entry.name.endsWith(extension)) {
			try {
				await rm(fullPath);
			} catch (e) {
				console.warn(`Could not remove file ${fullPath}: ${e}`);
			}
		}
	}
}

/**
 * Format category name to title
 */
function formatCategoryTitle(categoryPath: string): string {
	if (!categoryPath) return 'Blocks';
	return categoryPath
		.split(/[/\\]/)
		.map((part) =>
			part
				.split('-')
				.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
				.join(' '),
		)
		.join(' / ');
}

/**
 * Generate index.md for a category
 */
function generateIndexMarkdown(
	categoryPath: string,
	blocks: BlockInfo[],
	subcategories?: Array<{ name: string; path: string; count: number }>,
): string {
	const md: string[] = [];

	// Frontmatter with title set to "Overview"
	md.push('---');
	md.push('title: Overview');
	md.push('---');
	md.push('');

	// Import LinkCard component
	const hasSubcategories = subcategories && subcategories.length > 0;
	const hasBlocks = blocks.length > 0;
	if (hasSubcategories || hasBlocks) {
		md.push('import { LinkCard } from "@astrojs/starlight/components";');
		md.push('');
	}

	// Category
	const categoryName = categoryPath ? formatCategoryTitle(categoryPath) : 'Blocks';
	md.push(`**Category:** ${categoryName}`);
	md.push('');

	// Description
	if (blocks.length > 0 || (subcategories && subcategories.length > 0)) {
		const totalBlocks =
			blocks.length + (subcategories?.reduce((sum, sub) => sum + sub.count, 0) || 0);
		md.push(`This category contains ${totalBlocks} block${totalBlocks !== 1 ? 's' : ''}.`);
		md.push('');
	}

	// Subcategories list
	if (subcategories && subcategories.length > 0) {
		md.push('## Subcategories');
		md.push('');

		for (const subcat of subcategories.sort((a, b) => a.name.localeCompare(b.name))) {
			const subcatTitle = formatCategoryTitle(subcat.path.split('/').pop() || subcat.name);
			const subcatPath = `${subcat.path.split('/').pop()}/index`;
			const subcatDescription = `Contains ${subcat.count} block${subcat.count !== 1 ? 's' : ''}.`;
			md.push('<LinkCard');
			md.push(`  title="${subcatTitle}"`);
			md.push(`  href="/blocks/${subcatPath}"`);
			md.push(`  description="${subcatDescription}"`);
			md.push('/>');
			md.push('');
		}
	}

	// Blocks list
	if (blocks.length > 0) {
		md.push(subcategories && subcategories.length > 0 ? '## Blocks' : '## Blocks');
		md.push('');

		// Get the category path for building hrefs
		const categoryBasePath = categoryPath ? `${categoryPath}/` : '';

		for (const block of blocks.sort((a, b) => {
			// Sort by JSDoc blockName if available, otherwise blockType
			const aName = a.jsdoc?.blockName || formatBlockTitle(a.blockType);
			const bName = b.jsdoc?.blockName || formatBlockTitle(b.blockType);
			return aName.localeCompare(bName);
		})) {
			// Use JSDoc blockName if available, otherwise format blockType
			const blockTitle = block.jsdoc?.blockName || formatBlockTitle(block.blockType);
			const description =
				block.jsdoc?.description ||
				block.blockJsonDefinition.tooltip ||
				block.blockJsonDefinition.message0?.substring(0, 60) ||
				'No description';
			const blockHref = `/blocks/${categoryBasePath}${block.fileName}`;
			const cleanDescription = description.replace(/\n/g, ' ').substring(0, 100);
			md.push('<LinkCard');
			md.push(`  title="${blockTitle}"`);
			md.push(`  href="${blockHref}"`);
			md.push(`  description="${cleanDescription}"`);
			md.push('/>');
			md.push('');
		}
	} else if (!subcategories || subcategories.length === 0) {
		md.push('No blocks in this category.');
		md.push('');
	}

	return md.join('\n');
}

/**
 * Generate main index.mdx with blocks grouped by category
 */
function generateMainIndexMarkdown(blocks: BlockInfo[]): string {
	const md: string[] = [];

	// Frontmatter with title set to "Overview"
	md.push('---');
	md.push('title: Overview');
	md.push('---');
	md.push('');

	// Import LinkCard component
	md.push('import { LinkCard } from "@astrojs/starlight/components";');
	md.push('');

	// Category
	md.push('**Category:** Blocks');
	md.push('');

	// Group blocks by category
	const blocksByCategory = new Map<string, BlockInfo[]>();
	for (const block of blocks) {
		const category = block.category;
		if (!blocksByCategory.has(category)) {
			blocksByCategory.set(category, []);
		}
		blocksByCategory.get(category)!.push(block);
	}

	// Sort categories
	const sortedCategories = Array.from(blocksByCategory.entries()).sort((a, b) =>
		a[0].localeCompare(b[0]),
	);

	// Generate sections for each category
	for (const [category, categoryBlocks] of sortedCategories) {
		const categoryTitle = formatCategoryTitle(category);
		md.push(`## ${categoryTitle}`);
		md.push('');

		for (const block of categoryBlocks.sort((a, b) => {
			// Sort by JSDoc blockName if available, otherwise blockType
			const aName = a.jsdoc?.blockName || formatBlockTitle(a.blockType);
			const bName = b.jsdoc?.blockName || formatBlockTitle(b.blockType);
			return aName.localeCompare(bName);
		})) {
			// Use JSDoc blockName if available, otherwise format blockType
			const blockTitle = block.jsdoc?.blockName || formatBlockTitle(block.blockType);
			const description =
				block.jsdoc?.description ||
				block.blockJsonDefinition.tooltip ||
				block.blockJsonDefinition.message0?.substring(0, 60) ||
				'No description';
			// Get the full category path from the file path
			const relativePath = relative(BLOCKS_DIR, block.filePath);
			const pathParts = dirname(relativePath)
				.split(/[/\\]/)
				.filter((p) => p);
			const blockPath =
				pathParts.length > 0 ? `${pathParts.join('/')}/${block.fileName}` : block.fileName;
			const blockHref = `/blocks/${blockPath}`;
			const cleanDescription = description.replace(/\n/g, ' ').substring(0, 100);
			md.push('<LinkCard');
			md.push(`  title="${blockTitle}"`);
			md.push(`  href="${blockHref}"`);
			md.push(`  description="${cleanDescription}"`);
			md.push('/>');
			md.push('');
		}
	}

	return md.join('\n');
}

/**
 * Update block help definitions CSV with new image URLs
 */
async function updateHelpDefinitions(blocks: BlockInfo[]) {
	const HELP_CSV_PATH = 'Help Page/block_help_populated.csv';
	const HELP_IMAGE_BASE_URL = 'https://stemstacks.org/help/images/';

	if (!existsSync(HELP_CSV_PATH)) {
		console.warn(`Help CSV not found at ${HELP_CSV_PATH}`);
		return;
	}

	console.log('\nUpdating help definitions CSV...');

	try {
		const csvContent = await readFile(HELP_CSV_PATH, 'utf-8');
		const lines = csvContent.split('\n');
		if (lines.length < 1) return;

		const header = lines[0];
		// Simple CSV parse that handles optional quotes
		const columns = header.split(',').map(c => c.replace(/^["']|["']$/g, '').trim());
		const blockNameIdx = columns.indexOf('block_name');
		const blockImageUrlIdx = columns.indexOf('block_image_url');
		const descriptionIdx = columns.indexOf('description');

		if (blockNameIdx === -1 || blockImageUrlIdx === -1) {
			console.error(`CSV header is missing required columns. Found: ${columns.join(', ')}`);
			return;
		}

		let updatedCount = 0;
		const updatedLines = lines.map((line, idx) => {
			if (idx === 0 || !line.trim()) return line;

			const fields = line.split(',');
			const blockName = fields[blockNameIdx]?.replace(/^["']|["']$/g, '').trim();

			if (!blockName) return line;

			// Find matching block
			const block = blocks.find((b) => b.blockType === blockName);
			if (block) {
				// We found a match for this block name
				let changed = false;

				if (block.imagePath) {
					// Update image URL if we have a generated image
					fields[blockImageUrlIdx] = `${HELP_IMAGE_BASE_URL}${block.blockType}.png`;
					changed = true;
				}

				if (block.jsdoc?.description && descriptionIdx !== -1) {
					// Only update if current description is empty to avoid overwriting manual edits
					const currentDesc = fields[descriptionIdx]?.trim();
					if (!currentDesc || currentDesc === '""' || currentDesc === "''") {
						// Clean up description for CSV (no newlines, escape quotes)
						const cleanDesc = block.jsdoc.description
							.replace(/\n/g, ' ')
							.replace(/"/g, '""');
						fields[descriptionIdx] = `"${cleanDesc}"`;
						changed = true;
					}
				}

				if (changed) {
					updatedCount++;
					return fields.join(',');
				}
			}

			return line;
		});

		await writeFile(HELP_CSV_PATH, updatedLines.join('\n'), 'utf-8');
		console.log(`Updated ${updatedCount} entries in help definitions CSV.`);
	} catch (error) {
		console.error('Error updating help definitions CSV:', error);
	}
}

/**
 * Main function
 */
async function main() {
	console.log('Starting block documentation generation...');
	console.log(`Blocks directory: ${BLOCKS_DIR}`);
	console.log(`Docs directory: ${DOCS_DIR}`);

	// Clean up docs directory
	console.log('Cleaning up docs directory...');
	await cleanupDocsDir();

	// Find all block files
	console.log('Scanning for block files...');
	const blockFiles = await findBlockFiles(BLOCKS_DIR, BLOCKS_DIR);
	console.log(`Found ${blockFiles.length} block files`);

	// Parse each block file
	const blocks: BlockInfo[] = [];
	for (const file of blockFiles) {
		try {
			const block = await parseBlockFile(file, BLOCKS_DIR);
			if (block) {
				blocks.push(block);
			}
		} catch (error) {
			console.error(`Error parsing ${file}:`, error);
		}
	}

	console.log(`Successfully parsed ${blocks.length} blocks`);

	// Generate block images
	console.log('\\nGenerating block images...');
	let imagePathMap = new Map<string, string>();
	try {
		imagePathMap = await generateBlockImages(BLOCKS_DIR, BLOCKS_DIR);
		// Assign image paths to blocks
		for (const block of blocks) {
			const imagePath = imagePathMap.get(block.blockType);
			if (imagePath) {
				block.imagePath = imagePath;
			}
		}
		console.log(`Generated ${imagePathMap.size} block images\\n`);
	} catch (error) {
		console.error('Warning: Failed to generate block images:', error);
		console.log('Continuing without images...\\n');
	}

	// Group blocks by category path
	const blocksByCategory = new Map<string, BlockInfo[]>();

	// Generate documentation for each block (only if JSDoc is present)
	let docsGenerated = 0;
	for (const block of blocks) {
		try {
			// Only generate if JSDoc is present
			if (!block.jsdoc) {
				console.log(`Skipped (no JSDoc): ${block.blockType}`);
				continue;
			}

			const relativePath = relative(BLOCKS_DIR, block.filePath);
			const pathParts = dirname(relativePath)
				.split(/[/\\]/)
				.filter((p) => p);
			const docPath = join(DOCS_DIR, ...pathParts, `${block.fileName}.mdx`);

			// Generate markdown (returns null if no JSDoc)
			const markdown = generateMarkdown(block);

			if (!markdown) {
				console.log(`Skipped (insufficient JSDoc): ${block.blockType}`);
				continue;
			}

			// Ensure directory exists
			await mkdir(dirname(docPath), { recursive: true });

			await writeFile(docPath, markdown, 'utf-8');
			docsGenerated++;

			console.log(`Generated: ${relative(DOCS_DIR, docPath)}`);

			// Group by category for index generation
			const categoryPath = pathParts.join('/');
			if (!blocksByCategory.has(categoryPath)) {
				blocksByCategory.set(categoryPath, []);
			}
			blocksByCategory.get(categoryPath)!.push(block);
		} catch (error) {
			console.error(`Error generating docs for ${block.blockType}:`, error);
		}
	}

	// Generate index.md files for each category
	console.log('\nGenerating index files...');

	// Find subcategories for each parent category
	const categorySubcategories = new Map<
		string,
		Array<{ name: string; path: string; count: number }>
	>();

	// First pass: identify subcategories
	for (const [categoryPath] of blocksByCategory) {
		if (categoryPath) {
			const pathParts = categoryPath.split('/');
			if (pathParts.length > 1) {
				// This is a nested category, add it to parent's subcategories
				const parentPath = pathParts.slice(0, -1).join('/');
				const subcatName = pathParts[pathParts.length - 1];
				const subcatPath = categoryPath;

				if (!categorySubcategories.has(parentPath)) {
					categorySubcategories.set(parentPath, []);
				}

				const subcats = categorySubcategories.get(parentPath)!;
				if (!subcats.find((s) => s.path === subcatPath)) {
					subcats.push({
						count: blocksByCategory.get(categoryPath)?.length || 0,
						name: subcatName,
						path: subcatPath,
					});
				}
			}
		}
	}

	// Generate indexes for each category
	for (const [categoryPath, categoryBlocks] of blocksByCategory) {
		try {
			const indexPath = categoryPath
				? join(DOCS_DIR, ...categoryPath.split('/'), 'index.mdx')
				: join(DOCS_DIR, 'index.mdx');

			// Ensure directory exists
			await mkdir(dirname(indexPath), { recursive: true });

			// Get subcategories for this category
			const subcategories = categorySubcategories.get(categoryPath);

			// Generate index markdown
			const indexMarkdown = generateIndexMarkdown(categoryPath, categoryBlocks, subcategories);
			await writeFile(indexPath, indexMarkdown, 'utf-8');

			console.log(`Generated index: ${relative(DOCS_DIR, indexPath)}`);
		} catch (error) {
			console.error(`Error generating index for ${categoryPath}:`, error);
		}
	}

	// Generate index files for parent categories that have subcategories but no direct blocks
	for (const [parentPath, subcategories] of categorySubcategories) {
		// Skip if we already generated an index for this exact path
		if (blocksByCategory.has(parentPath)) continue;

		try {
			const indexPath = join(DOCS_DIR, ...parentPath.split('/'), 'index.mdx');

			// Ensure directory exists
			await mkdir(dirname(indexPath), { recursive: true });

			// Generate index markdown with subcategories
			const indexMarkdown = generateIndexMarkdown(parentPath, [], subcategories);
			await writeFile(indexPath, indexMarkdown, 'utf-8');

			console.log(`Generated parent index: ${relative(DOCS_DIR, indexPath)}`);
		} catch (error) {
			console.error(`Error generating parent index for ${parentPath}:`, error);
		}
	}

	// Generate main blocks index.mdx
	try {
		const mainIndexPath = join(DOCS_DIR, 'index.mdx');
		const mainIndexMarkdown = generateMainIndexMarkdown(blocks);
		await writeFile(mainIndexPath, mainIndexMarkdown, 'utf-8');
		console.log(`Generated main index: ${relative(DOCS_DIR, mainIndexPath)}`);
	} catch (error) {
		console.error('Error generating main index:', error);
	}

	// Update help definitions CSV
	await updateHelpDefinitions(blocks);

	console.log(
		`\nDocumentation generation complete! Generated ${docsGenerated} documentation files (of ${blocks.length} total blocks) and ${blocksByCategory.size + 1} index files.`,
	);

	process.exit(0);
}

// Run the script
main().catch((error) => {
	console.error('Fatal error:', error);
	process.exit(1);
});
