/**
 * @fileoverview Blockly plugin that adds a context menu option to save blocks as SVG, PNG, JPEG, and WEBP images.
 * Includes a toggle to export either a single block or all connected blocks.
 */
import * as Blockly from 'blockly/core';

/**
 * Plugin that adds a "Save as Image" option to block context menus.
 * Allows users to export blocks as SVG, PNG, JPEG, and WEBP images by right-clicking on any block.
 * Includes a toggle menu item to switch between exporting single blocks or all connected blocks.
 *
 * Optimization changes:
 * - Removed PNG conversion functionality
 * - Streamlined SVG generation logic
 * - Simplified block filtering
 * - Reduced console logging overhead
 * - Improved error handling for image operations
 */
export class SaveToImagePlugin {
	/** The workspace. */
	protected workspace: Blockly.WorkspaceSvg;
	/** The PNG resolution multiplier (default: 4x for high quality). */
	protected pngResolution: number;
	/** Whether to export connected blocks or just the single clicked block. */
	protected exportConnectedBlocks: boolean;
	/** Prefix for the exported filename (e.g. 'block-build', 'block-design'). Default: 'block' */
	protected filenamePrefix: string;

	/**
	 * Constructor for SaveToImagePlugin.
	 *
	 * @param workspace The workspace that the plugin will be added to.
	 * @param pngResolution The resolution multiplier for PNG exports (default: 4).
	 * @param filenamePrefix The prefix for exported filenames (default: 'block').
	 */
	constructor(
		workspace: Blockly.WorkspaceSvg,
		pngResolution: number = 4,
		filenamePrefix: string = 'block',
	) {
		this.workspace = workspace;
		this.pngResolution = pngResolution;
		this.filenamePrefix = filenamePrefix;
		this.exportConnectedBlocks = false; // Default to single block only
	}

	/**
	 * Initialize the plugin by registering the context menu items.
	 */
	init(): void {
		const CONTEXT_MENU_ITEMS = [
			// Simple Line
			{
				callback: (_: Blockly.ContextMenuRegistry.Scope) => {
					// Do nothing
				},
				displayText: '━━━━━━━━',
				id: 'workspaceSeparator_1',
				preconditionFn: () => 'disabled',
				scopeType: Blockly.ContextMenuRegistry.ScopeType.BLOCK,
				weight: 199,
			},
			// Toggle for single block vs connected blocks export
			{
				callback: (_: Blockly.ContextMenuRegistry.Scope) => {
					this.exportConnectedBlocks = !this.exportConnectedBlocks;
				},
				displayText: () => {
					return this.exportConnectedBlocks
						? '☑ Export Connected Blocks'
						: '☐ Export Connected Blocks';
				},
				id: 'toggleConnectedBlocks',
				preconditionFn: () => 'enabled',
				scopeType: Blockly.ContextMenuRegistry.ScopeType.BLOCK,
				weight: 199.5,
			},
			// SVG export context menu item
			{
				callback: (scope: Blockly.ContextMenuRegistry.Scope) => {
					try {
						const block = this.extractBlockFromScope(scope);
						if (block) {
							const workspace = block.workspace as Blockly.WorkspaceSvg;
							this.exportBlockToSvg(block, workspace);
						} else {
							console.error('SaveToImagePlugin: Could not extract block from scope');
						}
					} catch (error) {
						console.error('SaveToImagePlugin: Error in SVG context menu callback:', error);
					}
				},
				displayText: 'Save as SVG',
				id: 'saveToSvg',
				preconditionFn: () => 'enabled',
				scopeType: Blockly.ContextMenuRegistry.ScopeType.BLOCK,
				weight: 200,
			},
			// PNG export context menu item
			{
				callback: (scope: Blockly.ContextMenuRegistry.Scope) => {
					try {
						const block = this.extractBlockFromScope(scope);
						if (block) {
							const workspace = block.workspace as Blockly.WorkspaceSvg;
							this.exportBlockToPng(block, workspace);
						} else {
							console.error('SaveToImagePlugin: Could not extract block from scope');
						}
					} catch (error) {
						console.error('SaveToImagePlugin: Error in PNG context menu callback:', error);
					}
				},
				displayText: 'Save as PNG',
				id: 'saveToPng',
				preconditionFn: () => 'enabled',
				scopeType: Blockly.ContextMenuRegistry.ScopeType.BLOCK,
				weight: 201,
			},
			// JPG export context menu item
			{
				callback: (scope: Blockly.ContextMenuRegistry.Scope) => {
					try {
						const block = this.extractBlockFromScope(scope);
						if (block) {
							const workspace = block.workspace as Blockly.WorkspaceSvg;
							this.exportBlockToJpg(block, workspace);
						} else {
							console.error('SaveToImagePlugin: Could not extract block from scope');
						}
					} catch (error) {
						console.error('SaveToImagePlugin: Error in JPG context menu callback:', error);
					}
				},
				displayText: 'Save as JPG',
				id: 'saveToJpg',
				preconditionFn: () => 'enabled',
				scopeType: Blockly.ContextMenuRegistry.ScopeType.BLOCK,
				weight: 202,
			},
			// WebP export context menu item
			{
				callback: (scope: Blockly.ContextMenuRegistry.Scope) => {
					try {
						const block = this.extractBlockFromScope(scope);
						if (block) {
							const workspace = block.workspace as Blockly.WorkspaceSvg;
							this.exportBlockToWebp(block, workspace);
						} else {
							console.error('SaveToImagePlugin: Could not extract block from scope');
						}
					} catch (error) {
						console.error('SaveToImagePlugin: Error in WebP context menu callback:', error);
					}
				},
				displayText: 'Save as WebP',
				id: 'saveToWebp',
				preconditionFn: () => 'enabled',
				scopeType: Blockly.ContextMenuRegistry.ScopeType.BLOCK,
				weight: 203,
			},
			// Simple Line
			{
				callback: (_: Blockly.ContextMenuRegistry.Scope) => {
					// Do nothing
				},
				displayText: '━━━━━━━━',
				id: 'workspaceSeparator_2',
				preconditionFn: () => 'disabled',
				scopeType: Blockly.ContextMenuRegistry.ScopeType.BLOCK,
				weight: 204,
			},
		];

		// Register all context menu items
		CONTEXT_MENU_ITEMS.forEach((item) => {
			if (Blockly.ContextMenuRegistry.registry.getItem(item.id)) {
				Blockly.ContextMenuRegistry.registry.unregister(item.id);
			}
			Blockly.ContextMenuRegistry.registry.register(item);
		});
	}

	/**
	 * Extracts a block from the context menu scope object.
	 *
	 * @param scope The context menu scope.
	 * @returns The extracted block or null if not found.
	 */
	private extractBlockFromScope(scope: Blockly.ContextMenuRegistry.Scope): Blockly.BlockSvg | null {
		if (scope instanceof Blockly.BlockSvg) {
			return scope;
		}

		if (scope && typeof scope === 'object') {
			if ('block' in scope && scope.block instanceof Blockly.BlockSvg) {
				return scope.block as Blockly.BlockSvg;
			}
			if ('focusedNode' in scope && scope.focusedNode instanceof Blockly.BlockSvg) {
				return scope.focusedNode as Blockly.BlockSvg;
			}
		}

		return null;
	}

	/**
	 * Exports a block and all its connected blocks to an SVG file.
	 *
	 * @param block The block to export.
	 * @param workspace The workspace containing the block (optional, defaults to this.workspace).
	 */
	exportBlockToSvg(block: Blockly.BlockSvg, workspace?: Blockly.WorkspaceSvg): void {
		try {
			const targetWorkspace = workspace || this.workspace;

			// If exporting single block, use temporary workspace for clean export
			if (!this.exportConnectedBlocks) {
				const { workspace: tempWorkspace, container } =
					this.createTemporaryWorkspace(targetWorkspace);
				try {
					const recreatedBlock = this.serializeAndRecreateBlock(block, tempWorkspace);
					const allBlocks = [recreatedBlock];
					const bbox = this.calculateBoundingBox(allBlocks);
					const svgString = this.createBlockSVG(allBlocks, bbox, tempWorkspace);
					this.downloadSvg(svgString, block.type);
				} finally {
					this.cleanupTemporaryWorkspace(tempWorkspace, container);
				}
			} else {
				// Get the entire block stack (the clicked block plus all connected blocks)
				const allBlocks = this.getAllConnectedBlocks(block);

				// Calculate the bounding box of all blocks
				const bbox = this.calculateBoundingBox(allBlocks);

				// Create SVG from the blocks
				const svgString = this.createBlockSVG(allBlocks, bbox, targetWorkspace);

				// Trigger SVG download
				this.downloadSvg(svgString, block.type);
			}
		} catch (error) {
			console.error('SaveToImagePlugin: Error during SVG export:', error);
			throw error; // Re-throw for proper error handling
		}
	}

	/**
	 * Exports a block and all its connected blocks to a PNG file.
	 *
	 * @param block The block to export.
	 * @param workspace The workspace containing the block (optional, defaults to this.workspace).
	 */
	exportBlockToPng(block: Blockly.BlockSvg, workspace?: Blockly.WorkspaceSvg): void {
		try {
			const targetWorkspace = workspace || this.workspace;

			// If exporting single block, use temporary workspace for clean export
			if (!this.exportConnectedBlocks) {
				const { workspace: tempWorkspace, container } =
					this.createTemporaryWorkspace(targetWorkspace);
				try {
					const recreatedBlock = this.serializeAndRecreateBlock(block, tempWorkspace);
					const allBlocks = [recreatedBlock];
					const bbox = this.calculateBoundingBox(allBlocks);
					const svgString = this.createBlockSVGForPng(allBlocks, bbox, tempWorkspace);
					this.svgToPngAndDownload(svgString, block.type, bbox.width, bbox.height);
				} finally {
					this.cleanupTemporaryWorkspace(tempWorkspace, container);
				}
			} else {
				// Get the entire block stack (the clicked block plus all connected blocks)
				const allBlocks = this.getAllConnectedBlocks(block);

				// Calculate the bounding box of all blocks
				const bbox = this.calculateBoundingBox(allBlocks);

				// Create SVG from the blocks (with transparent background for PNG)
				const svgString = this.createBlockSVGForPng(allBlocks, bbox, targetWorkspace);

				// Convert SVG to PNG and download
				this.svgToPngAndDownload(svgString, block.type, bbox.width, bbox.height);
			}
		} catch (error) {
			console.error('SaveToImagePlugin: Error during PNG export:', error);
			throw error; // Re-throw for proper error handling
		}
	}

	/**
	 * Exports a block and all its connected blocks to a JPG file with white background.
	 *
	 * @param block The block to export.
	 */
	exportBlockToJpg(block: Blockly.BlockSvg, workspace?: Blockly.WorkspaceSvg): void {
		try {
			const targetWorkspace = workspace || this.workspace;

			// If exporting single block, use temporary workspace for clean export
			if (!this.exportConnectedBlocks) {
				const { workspace: tempWorkspace, container } =
					this.createTemporaryWorkspace(targetWorkspace);
				try {
					const recreatedBlock = this.serializeAndRecreateBlock(block, tempWorkspace);
					const allBlocks = [recreatedBlock];
					const bbox = this.calculateBoundingBox(allBlocks);
					const svgString = this.createBlockSVGForJpg(allBlocks, bbox, tempWorkspace);
					this.svgToJpgAndDownload(svgString, block.type, bbox.width, bbox.height);
				} finally {
					this.cleanupTemporaryWorkspace(tempWorkspace, container);
				}
			} else {
				// Get the entire block stack (the clicked block plus all connected blocks)
				const allBlocks = this.getAllConnectedBlocks(block);

				// Calculate the bounding box of all blocks
				const bbox = this.calculateBoundingBox(allBlocks);

				// Create SVG from the blocks (with white background for JPG)
				const svgString = this.createBlockSVGForJpg(allBlocks, bbox, targetWorkspace);

				// Convert SVG to JPG and download
				this.svgToJpgAndDownload(svgString, block.type, bbox.width, bbox.height);
			}
		} catch (error) {
			console.error('SaveToImagePlugin: Error during JPG export:', error);
			throw error; // Re-throw for proper error handling
		}
	}

	/**
	 * Exports a block and all its connected blocks to a WebP file with transparent background.
	 *
	 * @param block The block to export.
	 */
	exportBlockToWebp(block: Blockly.BlockSvg, workspace?: Blockly.WorkspaceSvg): void {
		try {
			const targetWorkspace = workspace || this.workspace;

			// If exporting single block, use temporary workspace for clean export
			if (!this.exportConnectedBlocks) {
				const { workspace: tempWorkspace, container } =
					this.createTemporaryWorkspace(targetWorkspace);
				try {
					const recreatedBlock = this.serializeAndRecreateBlock(block, tempWorkspace);
					const allBlocks = [recreatedBlock];
					const bbox = this.calculateBoundingBox(allBlocks);
					const svgString = this.createBlockSVGForWebp(allBlocks, bbox, tempWorkspace);
					this.svgToWebpAndDownload(svgString, block.type, bbox.width, bbox.height);
				} finally {
					this.cleanupTemporaryWorkspace(tempWorkspace, container);
				}
			} else {
				// Get the entire block stack (the clicked block plus all connected blocks)
				const allBlocks = this.getAllConnectedBlocks(block);

				// Calculate the bounding box of all blocks
				const bbox = this.calculateBoundingBox(allBlocks);

				// Create SVG from the blocks (with transparent background for WebP)
				const svgString = this.createBlockSVGForWebp(allBlocks, bbox, targetWorkspace);

				// Convert SVG to WebP and download
				this.svgToWebpAndDownload(svgString, block.type, bbox.width, bbox.height);
			}
		} catch (error) {
			console.error('SaveToImagePlugin: Error during WebP export:', error);
			throw error; // Re-throw for proper error handling
		}
	}

	/**
	 * Gets all blocks connected to the given block (the entire stack).
	 *
	 * @param block The starting block.
	 * @returns Array of all connected blocks or just the single block if toggle is off.
	 */
	protected getAllConnectedBlocks(block: Blockly.BlockSvg): Blockly.BlockSvg[] {
		// If toggle is off, only export the single block
		if (!this.exportConnectedBlocks) {
			return [block];
		}

		const blocks: Blockly.BlockSvg[] = [];
		const visited = new Set<string>();

		const traverse = (current: Blockly.BlockSvg | null): void => {
			if (!current || visited.has(current.id)) return;

			visited.add(current.id);
			blocks.push(current);

			// Traverse to previous and next blocks
			const previousBlock = current.getPreviousBlock();
			if (previousBlock) {
				traverse(previousBlock as Blockly.BlockSvg);
			}

			const nextBlock = current.getNextBlock();
			if (nextBlock) {
				traverse(nextBlock as Blockly.BlockSvg);
			}

			// Traverse to child blocks (blocks connected to inputs)
			for (const input of current.inputList) {
				const targetBlock = input.connection?.targetBlock();
				if (targetBlock) {
					traverse(targetBlock as Blockly.BlockSvg);
				}
			}
		};

		traverse(block);
		return blocks;
	}

	/**
	 * Creates a temporary workspace for exporting a single block in isolation.
	 * The workspace is hidden and configured with the same settings as the source workspace.
	 *
	 * @param sourceWorkspace The source workspace to copy settings from.
	 * @returns Object containing the temporary workspace and container element.
	 */
	private createTemporaryWorkspace(sourceWorkspace: Blockly.WorkspaceSvg): {
		workspace: Blockly.WorkspaceSvg;
		container: HTMLElement;
	} {
		// Create a hidden container
		const container = document.createElement('div');
		container.style.position = 'absolute';
		container.style.width = '1000px';
		container.style.height = '1000px';
		container.style.left = '-10000px';
		container.style.top = '-10000px';
		container.style.visibility = 'hidden';
		container.style.pointerEvents = 'none';
		document.body.appendChild(container);

		// Copy settings from source workspace
		const options: Blockly.BlocklyOptions = {
			renderer: sourceWorkspace.options.renderer || 'geras',
			theme: sourceWorkspace.options.theme || sourceWorkspace.getTheme(),
			toolbox: undefined,
			zoom: {
				controls: false,
				startScale: 1.0,
				wheel: false,
			},
		};

		// Create the temporary workspace
		const tempWorkspace = Blockly.inject(container, options);

		return {
			container,
			workspace: tempWorkspace,
		};
	}

	/**
	 * Serializes a block and recreates it in the target workspace at position (0,0).
	 * Uses Blockly's built-in serialization to ensure proper block structure and state.
	 *
	 * @param block The block to serialize and recreate.
	 * @param targetWorkspace The temporary workspace to create the block in.
	 * @returns The recreated block.
	 */
	private serializeAndRecreateBlock(
		block: Blockly.BlockSvg,
		targetWorkspace: Blockly.WorkspaceSvg,
	): Blockly.BlockSvg {
		// Serialize the block to JSON
		const blockJson = Blockly.serialization.blocks.save(block);

		// Clear the temporary workspace
		targetWorkspace.clear();

		// Recreate the block in the temporary workspace
		if (blockJson) {
			Blockly.serialization.blocks.append(blockJson, targetWorkspace, {
				recordUndo: false,
			});
		}

		// Get the recreated block
		const allBlocks = targetWorkspace.getAllBlocks(false);
		if (allBlocks.length === 0) {
			throw new Error('Failed to recreate block in temporary workspace');
		}

		const recreatedBlock = allBlocks[0];

		// Initialize SVG and render the block
		if (recreatedBlock instanceof Blockly.BlockSvg) {
			recreatedBlock.initSvg();
			recreatedBlock.render();

			// Position the block at the origin for clean bounding box
			const currentBbox = recreatedBlock.getBoundingRectangle();
			recreatedBlock.moveBy(-currentBbox.left, -currentBbox.top);

			// Get the updated position after move
			const newBbox = recreatedBlock.getBoundingRectangle();
			if (newBbox.left !== 0 || newBbox.top !== 0) {
				// Adjust if needed
				recreatedBlock.moveBy(-newBbox.left, -newBbox.top);
			}
		}

		// Render the workspace to ensure all elements are in place
		targetWorkspace.render();

		return recreatedBlock as Blockly.BlockSvg;
	}

	/**
	 * Cleans up a temporary workspace by disposing it and removing its container.
	 *
	 * @param workspace The temporary workspace to dispose.
	 * @param container The container element to remove.
	 */
	private cleanupTemporaryWorkspace(workspace: Blockly.WorkspaceSvg, container: HTMLElement): void {
		try {
			// Dispose the workspace
			workspace.dispose();

			// Remove the container from DOM
			if (container.parentNode) {
				container.parentNode.removeChild(container);
			}
		} catch (error) {
			console.error('SaveToImagePlugin: Error cleaning up temporary workspace:', error);
		}
	}

	/**
	 * Calculates the bounding box for all blocks in the stack.
	 *
	 * @param blocks Array of blocks to measure.
	 * @returns Bounding box with x, y, width, and height.
	 */
	protected calculateBoundingBox(blocks: Blockly.BlockSvg[]): {
		x: number;
		y: number;
		width: number;
		height: number;
	} {
		if (blocks.length === 0) {
			return { height: 100, width: 100, x: 0, y: 0 };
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

		// Add padding to ensure we don't cut off edges
		const padding = 20;
		return {
			height: maxY - minY + padding * 2,
			width: maxX - minX + padding * 2,
			x: minX - padding,
			y: minY - padding,
		};
	}

	/**
	 * Creates a wrapper SVG containing all block elements with proper positioning.
	 *
	 * @param blocks Array of blocks to render.
	 * @param bbox Bounding box for the blocks.
	 * @returns SVG string.
	 */
	protected createBlockSVG(
		blocks: Blockly.BlockSvg[],
		bbox: {
			x: number;
			y: number;
			width: number;
			height: number;
		},
		workspace?: Blockly.WorkspaceSvg,
	): string {
		try {
			const targetWorkspace = workspace || this.workspace;

			// Ensure text areas display their current values
			this.updateTextAreaValues();

			// Get and clone the workspace canvas
			const blockCanvas = targetWorkspace.getCanvas();
			const blockCanvasClone = blockCanvas.cloneNode(true) as HTMLElement;
			blockCanvasClone.removeAttribute('transform');

			// Filter blocks if specific blocks are provided
			if (blocks.length > 0) {
				this.filterBlocksInCanvas(blockCanvasClone, blocks);
			}

			// Create the SVG wrapper
			const svg = this.createSvgWrapper(bbox);

			// Add styles and definitions
			this.addStylesToSvg(svg);
			this.addDefsToSvg(svg);

			// Add the block canvas
			svg.appendChild(blockCanvasClone);

			// Serialize and clean up the SVG
			let svgAsXML = new XMLSerializer().serializeToString(svg);
			svgAsXML = svgAsXML.replace(/&nbsp/g, '&#160');

			return svgAsXML;
		} catch (error) {
			console.error('SaveToImagePlugin: Error creating SVG:', error);
			throw new Error(
				`Failed to create SVG: ${error instanceof Error ? error.message : 'Unknown error'}`,
			);
		}
	}

	/**
	 * Updates text area values to ensure they display correctly in the SVG.
	 */
	private updateTextAreaValues(): void {
		const textAreas = document.getElementsByTagName('textarea');
		for (let i = 0; i < textAreas.length; i++) {
			textAreas[i].innerText = textAreas[i].value;
		}
	}

	/**
	 * Filters the canvas to only include specified blocks.
	 *
	 * @param canvas The canvas element to filter.
	 * @param blocks The blocks to keep.
	 */
	private filterBlocksInCanvas(canvas: HTMLElement, blocks: Blockly.BlockSvg[]): void {
		const blockIdsToInclude = new Set(blocks.map((b) => b.id));

		// Find block groups using multiple selectors
		const selectors = ['g.blocklyDraggable', 'g[data-id]', 'g'];
		let allBlockGroups: NodeListOf<Element> | null = null;

		for (const selector of selectors) {
			allBlockGroups = canvas.querySelectorAll(selector);
			if (allBlockGroups.length > 0) break;
		}

		if (!allBlockGroups) return;

		// Remove blocks not in our list
		Array.from(allBlockGroups).forEach((group: Element) => {
			const blockId = this.extractBlockIdFromElement(group);
			if (!blockId || !blockIdsToInclude.has(blockId)) {
				group.parentNode?.removeChild(group);
			}
		});
	}

	/**
	 * Extracts block ID from a DOM element.
	 *
	 * @param element The DOM element to extract ID from.
	 * @returns The block ID or null if not found.
	 */
	private extractBlockIdFromElement(element: Element): string | null {
		// Try direct data-id attribute
		let blockId = element.getAttribute('data-id');
		if (blockId) return blockId;

		// Look for block ID in child elements
		const blockPath = element.querySelector('[data-id]');
		if (blockPath) {
			blockId = blockPath.getAttribute('data-id');
			if (blockId) return blockId;
		}

		// Try to find ID in class names
		const classList = element.getAttribute('class') || '';
		const idMatch = classList.match(/blocklyId_([a-zA-Z0-9_]+)/);
		return idMatch ? idMatch[1] : null;
	}

	/**
	 * Creates the SVG wrapper element.
	 *
	 * @param bbox The bounding box for the SVG.
	 * @returns The SVG element.
	 */
	private createSvgWrapper(bbox: {
		x: number;
		y: number;
		width: number;
		height: number;
	}): SVGSVGElement {
		const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
		svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
		svg.setAttribute('viewBox', `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`);
		svg.setAttribute('width', bbox.width.toString());
		svg.setAttribute('height', bbox.height.toString());

		// Set class similar to workspace
		const renderer = this.workspace.options.renderer || 'geras';
		const theme = this.workspace.getTheme ? this.workspace.getTheme().name : '';
		svg.setAttribute('class', `blocklySvg ${renderer}-renderer ${theme}-theme`);

		// Add background styles (transparent background)
		svg.setAttribute(
			'style',
			`background-color: transparent; ${this.workspace.getInjectionDiv().style.cssText}`,
		);

		return svg;
	}

	/**
	 * Adds CSS styles to the SVG.
	 *
	 * @param svg The SVG element to add styles to.
	 */
	private addStylesToSvg(svg: SVGSVGElement): void {
		const css = Array.from(document.head.querySelectorAll('style'))
			.filter((el: HTMLStyleElement) => {
				const content = el.innerText || '';
				return /\.blocklySvg/.test(content) || (el.id && el.id.indexOf('blockly-') === 0);
			})
			.map((el: HTMLStyleElement) => el.innerText || '')
			.join('\n');

		if (css) {
			const style = document.createElement('style');
			style.textContent = css;
			svg.appendChild(style);
		}
	}

	/**
	 * Adds definitions (gradients, filters, etc.) to the SVG.
	 *
	 * @param svg The SVG element to add definitions to.
	 */
	private addDefsToSvg(svg: SVGSVGElement): void {
		const defs = this.workspace.getSvgGroup().getElementsByTagName('defs');
		for (const def of defs) {
			svg.appendChild(def.cloneNode(true));
		}
	}

	/**
	 * Creates a wrapper SVG containing all block elements with transparent background for PNG export.
	 *
	 * @param blocks Array of blocks to render.
	 * @param bbox Bounding box for the blocks.
	 * @returns SVG string with transparent background.
	 */
	protected createBlockSVGForPng(
		blocks: Blockly.BlockSvg[],
		bbox: {
			x: number;
			y: number;
			width: number;
			height: number;
		},
		workspace?: Blockly.WorkspaceSvg,
	): string {
		try {
			const targetWorkspace = workspace || this.workspace;

			// Ensure text areas display their current values
			this.updateTextAreaValues();

			// Get and clone the workspace canvas
			const blockCanvas = targetWorkspace.getCanvas();
			const blockCanvasClone = blockCanvas.cloneNode(true) as HTMLElement;
			blockCanvasClone.removeAttribute('transform');

			// Filter blocks if specific blocks are provided
			if (blocks.length > 0) {
				this.filterBlocksInCanvas(blockCanvasClone, blocks);
			}

			// Create the SVG wrapper with transparent background for PNG
			const svg = this.createSvgWrapperForPng(bbox);

			// Add styles and definitions
			this.addStylesToSvg(svg);
			this.addDefsToSvg(svg);

			// Add the block canvas
			svg.appendChild(blockCanvasClone);

			// Serialize and clean up the SVG
			let svgAsXML = new XMLSerializer().serializeToString(svg);
			svgAsXML = svgAsXML.replace(/&nbsp/g, '&#160');

			return svgAsXML;
		} catch (error) {
			console.error('SaveToImagePlugin: Error creating SVG for PNG:', error);
			throw new Error(
				`Failed to create SVG for PNG: ${error instanceof Error ? error.message : 'Unknown error'}`,
			);
		}
	}

	/**
	 * Creates a wrapper SVG containing all block elements with white background for JPG export.
	 *
	 * @param blocks Array of blocks to render.
	 * @param bbox Bounding box for the blocks.
	 * @returns SVG string with white background.
	 */
	protected createBlockSVGForJpg(
		blocks: Blockly.BlockSvg[],
		bbox: {
			x: number;
			y: number;
			width: number;
			height: number;
		},
		workspace?: Blockly.WorkspaceSvg,
	): string {
		try {
			const targetWorkspace = workspace || this.workspace;

			// Ensure text areas display their current values
			this.updateTextAreaValues();

			// Get and clone the workspace canvas
			const blockCanvas = targetWorkspace.getCanvas();
			const blockCanvasClone = blockCanvas.cloneNode(true) as HTMLElement;
			blockCanvasClone.removeAttribute('transform');

			// Filter blocks if specific blocks are provided
			if (blocks.length > 0) {
				this.filterBlocksInCanvas(blockCanvasClone, blocks);
			}

			// Create the SVG wrapper with white background for JPG
			const svg = this.createSvgWrapperForJpg(bbox);

			// Add styles and definitions
			this.addStylesToSvg(svg);
			this.addDefsToSvg(svg);

			// Add the block canvas
			svg.appendChild(blockCanvasClone);

			// Serialize and clean up the SVG
			let svgAsXML = new XMLSerializer().serializeToString(svg);
			svgAsXML = svgAsXML.replace(/&nbsp/g, '&#160');

			return svgAsXML;
		} catch (error) {
			console.error('SaveToImagePlugin: Error creating SVG for JPG:', error);
			throw new Error(
				`Failed to create SVG for JPG: ${error instanceof Error ? error.message : 'Unknown error'}`,
			);
		}
	}

	/**
	 * Creates a wrapper SVG containing all block elements with transparent background for WebP export.
	 *
	 * @param blocks Array of blocks to render.
	 * @param bbox Bounding box for the blocks.
	 * @returns SVG string with transparent background.
	 */
	protected createBlockSVGForWebp(
		blocks: Blockly.BlockSvg[],
		bbox: {
			x: number;
			y: number;
			width: number;
			height: number;
		},
		workspace?: Blockly.WorkspaceSvg,
	): string {
		try {
			const targetWorkspace = workspace || this.workspace;

			// Ensure text areas display their current values
			this.updateTextAreaValues();

			// Get and clone the workspace canvas
			const blockCanvas = targetWorkspace.getCanvas();
			const blockCanvasClone = blockCanvas.cloneNode(true) as HTMLElement;
			blockCanvasClone.removeAttribute('transform');

			// Filter blocks if specific blocks are provided
			if (blocks.length > 0) {
				this.filterBlocksInCanvas(blockCanvasClone, blocks);
			}

			// Create the SVG wrapper with transparent background for WebP
			const svg = this.createSvgWrapperForWebp(bbox);

			// Add styles and definitions
			this.addStylesToSvg(svg);
			this.addDefsToSvg(svg);

			// Add the block canvas
			svg.appendChild(blockCanvasClone);

			// Serialize and clean up the SVG
			let svgAsXML = new XMLSerializer().serializeToString(svg);
			svgAsXML = svgAsXML.replace(/&nbsp/g, '&#160');

			return svgAsXML;
		} catch (error) {
			console.error('SaveToImagePlugin: Error creating SVG for WebP:', error);
			throw new Error(
				`Failed to create SVG for WebP: ${error instanceof Error ? error.message : 'Unknown error'}`,
			);
		}
	}

	/**
	 * Creates the SVG wrapper element with transparent background for PNG export.
	 *
	 * @param bbox The bounding box for the SVG.
	 * @returns The SVG element with transparent background.
	 */
	private createSvgWrapperForPng(bbox: {
		x: number;
		y: number;
		width: number;
		height: number;
	}): SVGSVGElement {
		const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
		svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
		svg.setAttribute('viewBox', `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`);
		svg.setAttribute('width', bbox.width.toString());
		svg.setAttribute('height', bbox.height.toString());

		// Set class similar to workspace
		const renderer = this.workspace.options.renderer || 'geras';
		const theme = this.workspace.getTheme ? this.workspace.getTheme().name : '';
		svg.setAttribute('class', `blocklySvg ${renderer}-renderer ${theme}-theme`);

		// Add transparent background for PNG export
		svg.setAttribute(
			'style',
			`background-color: transparent; ${this.workspace.getInjectionDiv().style.cssText}`,
		);

		return svg;
	}

	/**
	 * Creates the SVG wrapper element with white background for JPG export.
	 *
	 * @param bbox The bounding box for the SVG.
	 * @returns The SVG element with white background.
	 */
	private createSvgWrapperForJpg(bbox: {
		x: number;
		y: number;
		width: number;
		height: number;
	}): SVGSVGElement {
		const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
		svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
		svg.setAttribute('viewBox', `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`);
		svg.setAttribute('width', bbox.width.toString());
		svg.setAttribute('height', bbox.height.toString());

		// Set class similar to workspace
		const renderer = this.workspace.options.renderer || 'geras';
		const theme = this.workspace.getTheme ? this.workspace.getTheme().name : '';
		svg.setAttribute('class', `blocklySvg ${renderer}-renderer ${theme}-theme`);

		// Add white background for JPG export
		svg.setAttribute(
			'style',
			`background-color: white; ${this.workspace.getInjectionDiv().style.cssText}`,
		);

		return svg;
	}

	/**
	 * Creates the SVG wrapper element with transparent background for WebP export.
	 *
	 * @param bbox The bounding box for the SVG.
	 * @returns The SVG element with transparent background.
	 */
	private createSvgWrapperForWebp(bbox: {
		x: number;
		y: number;
		width: number;
		height: number;
	}): SVGSVGElement {
		const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
		svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
		svg.setAttribute('viewBox', `${bbox.x} ${bbox.y} ${bbox.width} ${bbox.height}`);
		svg.setAttribute('width', bbox.width.toString());
		svg.setAttribute('height', bbox.height.toString());

		// Set class similar to workspace
		const renderer = this.workspace.options.renderer || 'geras';
		const theme = this.workspace.getTheme ? this.workspace.getTheme().name : '';
		svg.setAttribute('class', `blocklySvg ${renderer}-renderer ${theme}-theme`);

		// Add transparent background for WebP export
		svg.setAttribute(
			'style',
			`background-color: transparent; ${this.workspace.getInjectionDiv().style.cssText}`,
		);

		return svg;
	}

	/**
	 * Converts SVG string to PNG and triggers browser download with high resolution.
	 *
	 * @param svgString The SVG string to convert.
	 * @param blockType The type of block for filename generation.
	 * @param width Width of the image.
	 * @param height Height of the image.
	 */
	private svgToPngAndDownload(
		svgString: string,
		_blockType: string,
		width: number,
		height: number,
	): void {
		try {
			// Create data URI from SVG
			const data = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;

			// Convert SVG to PNG with high resolution
			this.svgToPng(data, width, height, (dataUri: string) => {
				if (dataUri) {
					const defaultName = this.filenamePrefix;
					const name = prompt('File name:', defaultName);
					if (name === null) return;
					const filename = `${name}.png`;

					const link = document.createElement('a');
					link.download = filename;
					link.href = dataUri;
					link.style.display = 'none';

					document.body.appendChild(link);
					link.click();
					document.body.removeChild(link);
				} else {
					throw new Error('PNG conversion failed - empty data URI');
				}
			});
		} catch (error) {
			console.error('SaveToImagePlugin: Error downloading PNG:', error);
			throw new Error(
				`Failed to download PNG: ${error instanceof Error ? error.message : 'Unknown error'}`,
			);
		}
	}

	/**
	 * Converts SVG string to JPG and triggers browser download with high resolution.
	 *
	 * @param svgString The SVG string to convert.
	 * @param blockType The type of block for filename generation.
	 * @param width Width of the image.
	 * @param height Height of the image.
	 */
	private svgToJpgAndDownload(
		svgString: string,
		_blockType: string,
		width: number,
		height: number,
	): void {
		try {
			// Create data URI from SVG
			const data = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;

			// Convert SVG to JPG with high resolution
			this.svgToJpg(data, width, height, (dataUri: string) => {
				if (dataUri) {
					const defaultName = this.filenamePrefix;
					const name = prompt('File name:', defaultName);
					if (name === null) return;
					const filename = `${name}.jpg`;

					const link = document.createElement('a');
					link.download = filename;
					link.href = dataUri;
					link.style.display = 'none';

					document.body.appendChild(link);
					link.click();
					document.body.removeChild(link);
				} else {
					throw new Error('JPG conversion failed - empty data URI');
				}
			});
		} catch (error) {
			console.error('SaveToImagePlugin: Error downloading JPG:', error);
			throw new Error(
				`Failed to download JPG: ${error instanceof Error ? error.message : 'Unknown error'}`,
			);
		}
	}

	/**
	 * Converts SVG string to WebP and triggers browser download with high resolution.
	 *
	 * @param svgString The SVG string to convert.
	 * @param blockType The type of block for filename generation.
	 * @param width Width of the image.
	 * @param height Height of the image.
	 */
	private svgToWebpAndDownload(
		svgString: string,
		_blockType: string,
		width: number,
		height: number,
	): void {
		try {
			// Create data URI from SVG
			const data = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;

			// Convert SVG to WebP with high resolution
			this.svgToWebp(data, width, height, (dataUri: string) => {
				if (dataUri) {
					const defaultName = this.filenamePrefix;
					const name = prompt('File name:', defaultName);
					if (name === null) return;
					const filename = `${name}.webp`;

					const link = document.createElement('a');
					link.download = filename;
					link.href = dataUri;
					link.style.display = 'none';

					document.body.appendChild(link);
					link.click();
					document.body.removeChild(link);
				} else {
					throw new Error('WebP conversion failed - empty data URI');
				}
			});
		} catch (error) {
			console.error('SaveToImagePlugin: Error downloading WebP:', error);
			throw new Error(
				`Failed to download WebP: ${error instanceof Error ? error.message : 'Unknown error'}`,
			);
		}
	}

	/**
	 * Converts an SVG data URI into a PNG data URI with high resolution.
	 *
	 * @param data SVG data URI.
	 * @param width Image width.
	 * @param height Image height.
	 * @param callback Callback function.
	 */
	private svgToPng(
		data: string,
		width: number,
		height: number,
		callback: (dataUri: string) => void,
	): void {
		try {
			const canvas = document.createElement('canvas');
			const context = canvas.getContext('2d');

			if (!context) {
				throw new Error('Unable to get 2D context from canvas');
			}

			const img = new Image();
			// Use configurable resolution multiplier for crisp output
			canvas.width = width * this.pngResolution;
			canvas.height = height * this.pngResolution;

			img.onload = () => {
				try {
					// Set high quality rendering
					context.imageSmoothingEnabled = true;
					context.imageSmoothingQuality = 'high';

					// Draw image with high resolution
					context.drawImage(img, 0, 0, width, height, 0, 0, canvas.width, canvas.height);

					const dataUri = canvas.toDataURL('image/png');
					callback(dataUri);
				} catch (err) {
					console.error('SaveToImagePlugin: Error converting canvas to PNG:', err);
					callback('');
				}
			};

			img.onerror = () => {
				console.error('SaveToImagePlugin: Error loading SVG image');
				callback('');
			};

			img.src = data;
		} catch (error) {
			console.error('SaveToImagePlugin: Error in SVG to PNG conversion:', error);
			callback('');
		}
	}

	/**
	 * Converts an SVG data URI into a JPG data URI with high resolution.
	 *
	 * @param data SVG data URI.
	 * @param width Image width.
	 * @param height Image height.
	 * @param callback Callback function.
	 */
	private svgToJpg(
		data: string,
		width: number,
		height: number,
		callback: (dataUri: string) => void,
	): void {
		try {
			const canvas = document.createElement('canvas');
			const context = canvas.getContext('2d');

			if (!context) {
				throw new Error('Unable to get 2D context from canvas');
			}

			const img = new Image();
			// Use configurable resolution multiplier for crisp output
			canvas.width = width * this.pngResolution;
			canvas.height = height * this.pngResolution;

			img.onload = () => {
				try {
					// Set high quality rendering
					context.imageSmoothingEnabled = true;
					context.imageSmoothingQuality = 'high';

					// Fill canvas with white background for JPG (JPG doesn't support transparency)
					context.fillStyle = 'white';
					context.fillRect(0, 0, canvas.width, canvas.height);

					// Draw image with high resolution
					context.drawImage(img, 0, 0, width, height, 0, 0, canvas.width, canvas.height);

					// Convert to JPG with high quality (1 quality)
					const dataUri = canvas.toDataURL('image/jpeg', 1);
					callback(dataUri);
				} catch (err) {
					console.error('SaveToImagePlugin: Error converting canvas to JPG:', err);
					callback('');
				}
			};

			img.onerror = () => {
				console.error('SaveToImagePlugin: Error loading SVG image');
				callback('');
			};

			img.src = data;
		} catch (error) {
			console.error('SaveToImagePlugin: Error in SVG to JPG conversion:', error);
			callback('');
		}
	}

	/**
	 * Converts an SVG data URI into a WebP data URI with high resolution.
	 *
	 * @param data SVG data URI.
	 * @param width Image width.
	 * @param height Image height.
	 * @param callback Callback function.
	 */
	private svgToWebp(
		data: string,
		width: number,
		height: number,
		callback: (dataUri: string) => void,
	): void {
		try {
			const canvas = document.createElement('canvas');
			const context = canvas.getContext('2d');

			if (!context) {
				throw new Error('Unable to get 2D context from canvas');
			}

			const img = new Image();
			// Use configurable resolution multiplier for crisp output
			canvas.width = width * this.pngResolution;
			canvas.height = height * this.pngResolution;

			img.onload = () => {
				try {
					// Set high quality rendering
					context.imageSmoothingEnabled = true;
					context.imageSmoothingQuality = 'high';

					// WebP supports transparency, so no background fill needed
					// Draw image with high resolution
					context.drawImage(img, 0, 0, width, height, 0, 0, canvas.width, canvas.height);

					// Convert to WebP with high quality (0.95 quality)
					const dataUri = canvas.toDataURL('image/webp', 0.95);
					callback(dataUri);
				} catch (err) {
					console.error('SaveToImagePlugin: Error converting canvas to WebP:', err);
					callback('');
				}
			};

			img.onerror = () => {
				console.error('SaveToImagePlugin: Error loading SVG image');
				callback('');
			};

			img.src = data;
		} catch (error) {
			console.error('SaveToImagePlugin: Error in SVG to WebP conversion:', error);
			callback('');
		}
	}

	/**
	 * Triggers the download of an SVG file.
	 *
	 * @param svgString The SVG content to download.
	 * @param blockType The type of block for filename generation.
	 */
	private downloadSvg(svgString: string, _blockType: string): void {
		try {
			// Create data URI from SVG
			const data = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;

			// Generate filename
			const defaultName = this.filenamePrefix;
			const name = prompt('File name:', defaultName);
			if (name === null) return;
			const filename = `${name}.svg`;

			// Create and trigger download
			const link = document.createElement('a');
			link.download = filename;
			link.href = data;
			link.style.display = 'none';

			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
		} catch (error) {
			console.error('SaveToImagePlugin: Error downloading SVG:', error);
			throw new Error(
				`Failed to download SVG: ${error instanceof Error ? error.message : 'Unknown error'}`,
			);
		}
	}
}

/**
 * Legacy export for backward compatibility.
 */
export class Plugin extends SaveToImagePlugin {}

/**
 * Registers the Save to Image plugin for the current Blockly workspace.
 * This function automatically detects the active workspace and initializes the plugin.
 *
 * @param workspace Optional workspace to register the plugin for. If not provided,
 *                  uses the main workspace from Blockly.getMainWorkspace().
 * @param pngResolution Optional PNG resolution multiplier (default: 4). Higher values
 *                      produce higher quality PNG exports but larger file sizes.
 * @returns The initialized SaveToImagePlugin instance.
 *
 * @example
 * ```typescript
 * import {registerPluginSaveToImage} from '../src/index';
 *
 * // Default resolution (4x)
 * registerPluginSaveToImage();
 *
 * // Custom high resolution (8x)
 * registerPluginSaveToImage(undefined, 8);
 *
 * // With specific workspace and resolution
 * registerPluginSaveToImage(workspace, 2);
 * ```
 */
export function registerPluginSaveToImage(
	workspace?: Blockly.WorkspaceSvg,
	pngResolution?: number,
	filenamePrefix?: string,
): SaveToImagePlugin {
	const targetWorkspace = workspace || (Blockly.getMainWorkspace() as Blockly.WorkspaceSvg);

	if (!targetWorkspace) {
		throw new Error(
			'No workspace found. Please ensure Blockly workspace is initialized before registering the Save to Image plugin.',
		);
	}

	const plugin = new SaveToImagePlugin(targetWorkspace, pngResolution, filenamePrefix);
	plugin.init();

	return plugin;
}
