/**
 * Block Image Generator
 * Uses Playwright to render Blockly blocks via the dev server and capture screenshots.
 *
 * This script:
 * 1. Starts the Astro dev server (or uses existing one)
 * 2. Navigates to /block-renderer?type=blockType for each block
 * 3. Waits for the block to render
 * 4. Captures a screenshot
 * 5. Saves it to public/images/blocks/
 */

import { type ChildProcess, spawn } from 'child_process';
import { existsSync } from 'fs';
import { mkdir, readdir, readFile, writeFile } from 'fs/promises';
import { dirname, join, relative } from 'path';

import { type Browser, chromium, type Page } from 'playwright';

const BLOCKS_DIR = 'src/components/react/Blockly/blocks';
const DOCS_DIR = 'src/content/docs/blocks';
const DEV_SERVER_URL = 'http://localhost:4321';
const DEV_SERVER_STARTUP_TIMEOUT = 30000; // 30 seconds

interface BlockDefinition {
	blockType: string;
	category: string;
	filePath: string;
}

let devServerProcess: ChildProcess | null = null;

/**
 * Recursively find all block files
 */
async function findBlockFiles(dir: string, baseDir: string = dir): Promise<string[]> {
	const files: string[] = [];

	try {
		const entries = await readdir(dir, { withFileTypes: true });

		for (const entry of entries) {
			const fullPath = join(dir, entry.name);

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
	} catch (error) {
		console.error(`Error reading directory ${dir}:`, error);
	}

	return files;
}

/**
 * Extract block type and check for JSDoc from a block file
 */
async function parseBlockFile(filePath: string, baseDir: string): Promise<BlockDefinition | null> {
	try {
		const content = await readFile(filePath, 'utf-8');

		// Extract blockType
		const blockTypeMatch = content.match(/export\s+const\s+blockType\s*=\s*['"]([^'"]+)['"]/);
		if (!blockTypeMatch) return null;

		const blockType = blockTypeMatch[1];

		// Check for JSDoc (only generate images for documented blocks)
		const hasJsDoc = content.includes('@blockName') || content.includes('@blockDescription');
		if (!hasJsDoc) return null;

		// Determine category from file path
		const relativePath = relative(baseDir, filePath);
		const pathParts = dirname(relativePath)
			.split(/[/\\]/)
			.filter((p) => p);
		const category = pathParts.length > 0 ? pathParts.join('/') : 'root';

		return {
			blockType,
			category,
			filePath,
		};
	} catch (error) {
		console.error(`Error parsing ${filePath}:`, error);
		return null;
	}
}

/**
 * Check if dev server is running
 */
async function isDevServerRunning(): Promise<boolean> {
	try {
		const response = await fetch(DEV_SERVER_URL, { method: 'HEAD' });
		return response.ok || response.status === 200;
	} catch {
		return false;
	}
}

/**
 * Start the dev server if not already running
 */
async function ensureDevServer(): Promise<void> {
	if (await isDevServerRunning()) {
		console.log('Dev server already running at', DEV_SERVER_URL);
		return;
	}

	console.log('Starting dev server...');

	devServerProcess = spawn('npm', ['run', 'dev'], {
		cwd: process.cwd(),
		shell: true,
		stdio: 'pipe',
	});

	// Wait for server to be ready
	const startTime = Date.now();
	while (Date.now() - startTime < DEV_SERVER_STARTUP_TIMEOUT) {
		if (await isDevServerRunning()) {
			console.log('Dev server started successfully');
			return;
		}
		await new Promise((resolve) => setTimeout(resolve, 1000));
	}

	throw new Error('Dev server failed to start within timeout');
}

/**
 * Stop the dev server if we started it
 */
function stopDevServer(): void {
	if (devServerProcess) {
		console.log('Stopping dev server...');
		devServerProcess.kill();
		devServerProcess = null;
	}
}

/**
 * Main function to generate block images
 */
export async function generateBlockImages(
	targetDir: string = BLOCKS_DIR,
	baseDir: string = BLOCKS_DIR,
): Promise<Map<string, string>> {
	console.log('Starting block image generation...');

	// Create docs directory if needed (images saved alongside MDX files)
	if (!existsSync(DOCS_DIR)) {
		await mkdir(DOCS_DIR, { recursive: true });
	}

	// Find all block files
	const blockFiles = await findBlockFiles(targetDir, baseDir);
	console.log(`Found ${blockFiles.length} block files`);

	// Parse block files to get definitions
	const blocks: BlockDefinition[] = [];
	for (const file of blockFiles) {
		const block = await parseBlockFile(file, BLOCKS_DIR);
		if (block) {
			blocks.push(block);
		}
	}
	console.log(`Found ${blocks.length} documented blocks to render`);

	if (blocks.length === 0) {
		console.log('No blocks to render');
		return new Map();
	}

	// Ensure dev server is running
	const devServerWasRunning = await isDevServerRunning();
	try {
		await ensureDevServer();
	} catch (error) {
		console.error('Failed to start dev server:', error);
		console.log('Please start the dev server manually with: npm run dev');
		return new Map();
	}

	// Launch browser
	console.log('Launching headless browser...');
	const browser: Browser = await chromium.launch({ headless: true });
	const page: Page = await browser.newPage();

	const imagePathMap = new Map<string, string>();
	let successCount = 0;
	let errorCount = 0;

	// Generate image for each block
	for (const block of blocks) {
		try {
			const url = `${DEV_SERVER_URL}/block-renderer?type=${encodeURIComponent(block.blockType)}`;

			// Navigate to the block renderer page
			await page.goto(url, { timeout: 10000, waitUntil: 'networkidle' });

			// Wait for the block to be rendered (window.blockRendered to be set)
			try {
				await page.waitForFunction('window.blockRendered !== undefined', { timeout: 5000 });
			} catch {
				console.warn(`  ✗ ${block.blockType}: Timeout waiting for render`);
				errorCount++;
				continue;
			}

			// Read the rendered block data including PNG data URI
			const result = (await page.evaluate('window.blockRendered')) as {
				success: boolean;
				pngDataUri?: string;
				width?: number;
				height?: number;
				error?: string;
			};

			if (!result.success) {
				console.warn(`  ✗ ${block.blockType}: ${result.error}`);
				errorCount++;
				continue;
			}

			if (!result.pngDataUri) {
				console.warn(`  ✗ ${block.blockType}: No PNG data generated`);
				errorCount++;
				continue;
			}

			// Ensure category subdirectory exists (same location as MDX files)
			const categoryDir = join(DOCS_DIR, block.category);
			if (!existsSync(categoryDir)) {
				await mkdir(categoryDir, { recursive: true });
			}

			// Save PNG from data URI
			const imagePath = join(categoryDir, `${block.blockType}.png`);
			// Use relative path from MDX file to the image in the same folder
			const relativeImagePath = `./${block.blockType}.png`;

			// Extract base64 data and write to file
			const base64Data = result.pngDataUri.replace(/^data:image\/png;base64,/, '');
			await writeFile(imagePath, Buffer.from(base64Data, 'base64'));

			imagePathMap.set(block.blockType, relativeImagePath);
			console.log(`  ✓ ${block.blockType}`);
			successCount++;
		} catch (error) {
			const errorMsg = error instanceof Error ? error.message : String(error);
			console.error(`  ✗ ${block.blockType}: ${errorMsg}`);
			errorCount++;
		}
	}

	await browser.close();

	// Stop dev server if we started it
	if (!devServerWasRunning) {
		stopDevServer();
	}

	console.log(`\nImage generation complete: ${successCount} succeeded, ${errorCount} failed`);

	return imagePathMap;
}

// Run standalone
if (process.argv[1]?.endsWith('generate-block-images.ts')) {
	generateBlockImages()
		.then(() => {
			console.log('Done!');
			process.exit(0);
		})
		.catch((error) => {
			console.error('Fatal error:', error);
			process.exit(1);
		});
}
