/**
 * Block Renderer Component
 * Renders a single Blockly block for documentation screenshot capture.
 * Uses shared SVG-to-PNG utilities for high-quality transparent images.
 */

import { useEffect, useRef, useState } from 'react';

import * as Blockly from 'blockly/core';

// Import and register custom field plugins
import { registerFieldColour } from '@blockly/field-colour';
import { registerFieldMultilineInput } from '@blockly/field-multilineinput';
import '@blockly/field-slider';
import '@blockly/field-bitmap';

// Import custom Forth fields and blocks
import '@forth-blockly/fields';
import '@forth-blockly/toolbox/frame';
import '@forth-blockly/toolbox/function';

import { exportBlockToPngDataUri } from '@forth-blockly/utils/svg-to-image';

// Import themes and utilities
import { darkTheme } from '@forth-blockly/config/default';

// Register the custom field plugins
registerFieldColour();
registerFieldMultilineInput();

export function BlockRenderer() {
	const containerRef = useRef<HTMLDivElement>(null);
	const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
	const [status, setStatus] = useState<string>('initializing');
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const blockType = params.get('type');

		if (!blockType) {
			setStatus('waiting');
			setError('No block type specified');
			(window as any).blockRendered = { error: 'No block type specified', success: false };
			return;
		}

		const container = containerRef.current;
		if (!container) return;

		const initWorkspace = async () => {
			try {
				// Create minimal workspace
				const workspace = Blockly.inject(container, {
					move: { drag: false, scrollbars: false, wheel: false },
					readOnly: false,
					renderer: 'geras',
					scrollbars: false,
					theme: darkTheme,
					trashcan: false,
					zoom: { controls: false, startScale: 1.0, wheel: false },
				});
				workspaceRef.current = workspace;

				// Check if block type is registered
				if (!Blockly.Blocks[blockType]) {
					(window as any).blockRendered = {
						blockType,
						error: `Block type '${blockType}' is not registered`,
						success: false,
					};
					return;
				}

				// Create and render the block
				const block = workspace.newBlock(blockType) as Blockly.BlockSvg;
				block.initSvg();
				block.render();
				block.moveBy(50, 50);

				// Wait for rendering
				await new Promise((r) => requestAnimationFrame(r));
				await new Promise((r) => setTimeout(r, 100));

				// Generate high-quality PNG
				const pngDataUri = await exportBlockToPngDataUri(block, workspace);

				(window as any).blockRendered = {
					blockType,
					pngDataUri,
					success: true,
				};

				setStatus('ready');
			} catch (err) {
				const errorMessage = err instanceof Error ? err.message : String(err);
				setError(errorMessage);
				setStatus('error');
				(window as any).blockRendered = { blockType, error: errorMessage, success: false };
			}
		};

		initWorkspace();

		return () => {
			workspaceRef.current?.dispose();
			workspaceRef.current = null;
		};
	}, []);

	return (
		<div className="w-full h-screen bg-transparent">
			<div className="hidden" data-error={error || ''} data-status={status} id="render-status" />
			<div
				className="w-[800px] h-[600px]"
				id="blockly-container"
				ref={containerRef}
				style={{ background: 'transparent' }}
			/>
		</div>
	);
}
