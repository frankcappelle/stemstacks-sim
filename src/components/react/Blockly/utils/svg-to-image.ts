/**
 * Shared utilities for converting Blockly blocks to high-quality images.
 * Used by both the save-to-image plugin and the documentation generator.
 */
import type * as Blockly from 'blockly/core';

/** Default PNG resolution multiplier for high-quality output */
export const DEFAULT_PNG_RESOLUTION = 4;

/**
 * Bounding box for SVG elements
 */
export interface BoundingBox {
	x: number;
	y: number;
	width: number;
	height: number;
}

/**
 * Result of SVG generation
 */
export interface SvgResult {
	svgString: string;
	width: number;
	height: number;
}

/**
 * Get computed Blockly styles for SVG export
 */
export function getComputedBlocklyStyles(): string {
	const styles: string[] = [];

	for (const sheet of document.styleSheets) {
		try {
			const rules = sheet.cssRules || sheet.rules;
			for (const rule of rules) {
				if (rule instanceof CSSStyleRule) {
					if (
						rule.selectorText?.includes('.blockly') ||
						rule.selectorText?.includes('.geras') ||
						rule.selectorText?.includes('DARK') ||
						rule.selectorText?.includes('[data-id]')
					) {
						styles.push(rule.cssText);
					}
				}
			}
		} catch {
			// Cross-origin stylesheets may throw
		}
	}

	return styles.join('\n');
}

/**
 * Calculate bounding box for an array of blocks
 */
export function calculateBoundingBox(
	blocks: Blockly.BlockSvg[],
	padding: number = 10,
): BoundingBox {
	if (blocks.length === 0) {
		return { height: 0, width: 0, x: 0, y: 0 };
	}

	let minX = Infinity;
	let minY = Infinity;
	let maxX = -Infinity;
	let maxY = -Infinity;

	for (const block of blocks) {
		const bbox = block.getBoundingRectangle();
		minX = Math.min(minX, bbox.left);
		minY = Math.min(minY, bbox.top);
		maxX = Math.max(maxX, bbox.right);
		maxY = Math.max(maxY, bbox.bottom);
	}

	return {
		height: Math.ceil(maxY - minY) + padding * 2,
		width: Math.ceil(maxX - minX) + padding * 2,
		x: minX - padding,
		y: minY - padding,
	};
}

/**
 * Creates an SVG string from a block with transparent background
 */
export function createBlockSVG(
	block: Blockly.BlockSvg,
	workspace: Blockly.WorkspaceSvg,
	padding: number = 10,
): SvgResult {
	const bbox = calculateBoundingBox([block], padding);

	// Clone the block canvas
	const blockCanvas = workspace.getCanvas();
	const blockCanvasClone = blockCanvas.cloneNode(true) as SVGGElement;
	blockCanvasClone.removeAttribute('transform');

	// Filter to only keep the target block
	const blockId = block.id;
	const children = Array.from(blockCanvasClone.children);
	for (const child of children) {
		const dataId = child.getAttribute('data-id');
		if (dataId && dataId !== blockId) {
			child.remove();
		}
	}

	// Create SVG wrapper with transparent background
	const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
	svg.setAttribute('viewBox', `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`);
	svg.setAttribute('width', bbox.width.toString());
	svg.setAttribute('height', bbox.height.toString());

	// Set theme class for proper styling
	const renderer = workspace.options.renderer || 'geras';
	const theme = workspace.getTheme ? workspace.getTheme().name : 'DARK';
	svg.setAttribute('class', `blocklySvg ${renderer}-renderer ${theme}-theme`);
	svg.setAttribute('style', 'background-color: transparent;');

	// Add styles
	const styleElement = document.createElementNS('http://www.w3.org/2000/svg', 'style');
	styleElement.textContent = getComputedBlocklyStyles();
	svg.appendChild(styleElement);

	// Add defs (filters, patterns, etc.)
	const defs = workspace.getParentSvg().querySelector('defs');
	if (defs) {
		svg.appendChild(defs.cloneNode(true));
	}

	// Add the block canvas
	svg.appendChild(blockCanvasClone);

	// Serialize
	let svgString = new XMLSerializer().serializeToString(svg);
	svgString = svgString.replace(/&nbsp/g, '&#160');

	return { height: bbox.height, svgString, width: bbox.width };
}

/**
 * Convert SVG string to PNG data URI using canvas
 */
export function svgToPng(
	svgString: string,
	width: number,
	height: number,
	resolution: number = DEFAULT_PNG_RESOLUTION,
): Promise<string> {
	return new Promise((resolve, reject) => {
		const canvas = document.createElement('canvas');
		const context = canvas.getContext('2d');

		if (!context) {
			reject(new Error('Unable to get 2D context from canvas'));
			return;
		}

		const img = new Image();

		// High resolution for crisp output
		canvas.width = width * resolution;
		canvas.height = height * resolution;

		img.onload = () => {
			try {
				// High quality rendering
				context.imageSmoothingEnabled = true;
				context.imageSmoothingQuality = 'high';

				// Draw scaled up for high resolution
				context.drawImage(img, 0, 0, width, height, 0, 0, canvas.width, canvas.height);

				const dataUri = canvas.toDataURL('image/png');
				resolve(dataUri);
			} catch (err) {
				reject(err);
			}
		};

		img.onerror = () => {
			reject(new Error('Failed to load SVG image'));
		};

		// Create data URI from SVG
		const svgDataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
		img.src = svgDataUri;
	});
}

/**
 * Export a single block to PNG data URI
 */
export async function exportBlockToPngDataUri(
	block: Blockly.BlockSvg,
	workspace: Blockly.WorkspaceSvg,
	resolution: number = DEFAULT_PNG_RESOLUTION,
): Promise<string> {
	const { svgString, width, height } = createBlockSVG(block, workspace);
	return svgToPng(svgString, width, height, resolution);
}
