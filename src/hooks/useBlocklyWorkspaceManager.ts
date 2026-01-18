import { useCallback, useEffect, useRef, useState } from 'react';

import { Events, serialization, svgResize, type WorkspaceSvg } from 'blockly';

import { updateGadgetsFromFrameWorkspace } from '@/components/react/Blockly/blocks/setup/design-setup';

import { canvasGenerator, forthGenerator } from '@forth-blockly/code-generator';

import { resetZoom, useBlocklyWorkspace } from '@forth-blockly/main';

export function useBlocklyWorkspaceManager({
	workspaceRef,
	workspaceType,
	workspaceConfig,
	initialJson,
	onCodeChange,
	onWorkspaceJsonChange,
	onWorkspaceRefChange,
	onCanvasCommandsChange,
	onInitComplete,
}: ForthBlockly.WorkspaceManagerProps) {
	const isFirstLoad = useRef(true);
	const hasLoadedFromStorage = useRef(false);
	const [toolboxCache, setToolboxCache] = useState<{
		items: any[];
		contentMap: Record<string, any>;
	} | null>(null);

	// Check if we should skip initialization (empty initialJson means wait)
	const shouldSkipInit = Object.keys(initialJson).length === 0;

	// Workspace changed handler
	const workspaceDidChange = useCallback(
		(workspace: WorkspaceSvg) => {
			if (isFirstLoad.current && !hasLoadedFromStorage.current) {
				// Skip initialization if we're waiting for another workspace
				if (shouldSkipInit) {
					return;
				}

				const storageKey = `${workspaceType}WorkspaceState`;
				const savedState = localStorage.getItem(storageKey);

				if (savedState) {
					try {
						const state = JSON.parse(savedState);
						// Disable events during load to prevent populateBlockPort from overriding saved values
						Events.disable();
						try {
							serialization.workspaces.load(state, workspace);
						} finally {
							Events.enable();
						}
						svgResize(workspace);

						// Update gadgets in function workspace based on frame workspace
						updateGadgetsFromFrameWorkspace();
						hasLoadedFromStorage.current = true;
					} catch (error) {
						console.error(`[${workspaceType}] Error loading saved workspace:`, error);
					}
				}
				isFirstLoad.current = false;

				// Signal initialization complete
				if (onInitComplete) {
					onInitComplete(workspace);
				}
			}

			// Generate Forth code from the workspace
			const generatedCode = forthGenerator.workspaceToCode(workspace);
			onCodeChange(generatedCode);

			// Save workspace state
			const state = serialization.workspaces.save(workspace);
			const stateJson = JSON.stringify(state);
			onWorkspaceJsonChange(stateJson);

			// Save to localStorage
			const storageKey = `${workspaceType}WorkspaceState`;
			localStorage.setItem(storageKey, stateJson);

			// Generate canvas commands for frame workspace
			if (workspaceType === 'frame' && onCanvasCommandsChange) {
				try {
					const canvasCode = canvasGenerator.workspaceToCode(workspace);

					// Make sure code is not empty
					if (canvasCode && canvasCode.trim() !== '[]') {
						try {
							// Try to parse the JSON
							const commandsArray = JSON.parse(canvasCode);

							// If we have nested arrays, flatten them
							const flattenedCommands = commandsArray.flatMap((cmd: any) =>
								Array.isArray(cmd) ? cmd : [cmd],
							);

							onCanvasCommandsChange(flattenedCommands);
						} catch (_error) {
							// console.error("JSON parsing error:", error);
							onCanvasCommandsChange([
								{ args: ['blank', 'blank', 'blank', 'blank', 'blank'], command: 'configPorts' },
							]);
						}
					} else {
						// Set default commands with at least configPorts
						onCanvasCommandsChange([
							{ args: ['blank', 'blank', 'blank', 'blank', 'blank'], command: 'configPorts' },
						]);
					}
				} catch (error) {
					console.error('Failed to parse canvas commands:', error);
					// Set default empty commands array on error
					onCanvasCommandsChange([
						{ args: ['blank', 'blank', 'blank', 'blank', 'blank'], command: 'configPorts' },
					]);
				}
			}
		},
		[
			workspaceType,
			onCodeChange,
			onWorkspaceJsonChange,
			onCanvasCommandsChange,
			onInitComplete,
			shouldSkipInit,
		],
	);

	// Initialize the workspace
	const { workspace } = useBlocklyWorkspace({
		disableOrphans: true,
		initialJson,
		onWorkspaceChange: workspaceDidChange,
		ref: workspaceRef,
		workspaceConfiguration: workspaceConfig,
	});

	// Load from localStorage when initialJson changes from empty to populated
	useEffect(() => {
		if (
			!shouldSkipInit &&
			Object.keys(initialJson).length > 0 &&
			workspace &&
			!hasLoadedFromStorage.current
		) {
			const storageKey = `${workspaceType}WorkspaceState`;
			const savedState = localStorage.getItem(storageKey);

			if (savedState) {
				try {
					const state = JSON.parse(savedState);
					// Disable events during load to prevent populateBlockPort from overriding saved values
					Events.disable();
					try {
						serialization.workspaces.load(state, workspace);
					} finally {
						Events.enable();
					}
					svgResize(workspace);

					// Update gadgets in function workspace based on frame workspace
					updateGadgetsFromFrameWorkspace();
					hasLoadedFromStorage.current = true;

					// Signal initialization complete
					if (onInitComplete) {
						onInitComplete(workspace);
					}
				} catch (error) {
					console.error(`[${workspaceType}] Error loading saved workspace:`, error);
				}
			} else {
				// No saved state, load from initialJson
				try {
					// Disable events during load
					Events.disable();
					try {
						serialization.workspaces.load(initialJson, workspace);
					} finally {
						Events.enable();
					}
					svgResize(workspace);

					if (workspaceType === 'function') {
						updateGadgetsFromFrameWorkspace();
					}
					hasLoadedFromStorage.current = true;

					// Signal initialization complete
					if (onInitComplete) {
						onInitComplete(workspace);
					}
				} catch (error) {
					console.error(`[${workspaceType}] Error loading initial workspace:`, error);
				}
			}
		}
	}, [shouldSkipInit, initialJson, workspaceType, workspace, onInitComplete]);

	// Store workspace reference in global store when it's available
	useEffect(() => {
		if (workspace) {
			onWorkspaceRefChange(workspace);

			// Cache toolbox items when workspace is created
			try {
				const toolbox = workspace.getToolbox();
				if (toolbox) {
					// @ts-ignore
					const items = toolbox.getToolboxItems();
					// @ts-ignore - cache the content map for direct access to items by ID
					const contentMap = toolbox.contentMap_;

					setToolboxCache({ contentMap, items });
				}
			} catch (_error) {
				console.warn(`Error caching ${workspaceType} toolbox items:`, _error);
			}
		}
	}, [workspace, onWorkspaceRefChange, workspaceType]);

	// Callback to select toolbox item
	const onToolboxItemSelect = useCallback(
		(name: string) => {
			try {
				if (workspace) {
					const toolbox = workspace.getToolbox();
					if (toolbox) {
						// Use cached items if available, otherwise fall back to fetching from toolbox
						// @ts-ignore - getToolboxItems() is available but not in the type definition
						const items = toolboxCache?.items || toolbox.getToolboxItems();
						const itemId = items.find((item: any) => item.getName && item.getName() === name)?.id_;

						if (itemId) {
							// Use cached content map if available, otherwise get from toolbox
							// @ts-ignore - getToolboxItemById() is available but not in the type definition
							const item = toolboxCache?.contentMap?.[itemId] || toolbox.getToolboxItemById(itemId);

							if (item) {
								// Make sure all parent categories are expanded
								let parent = item.getParent();
								while (parent) {
									if (parent.isCollapsible?.()) {
										parent.setExpanded(true);
									}
									parent = parent.getParent();
								}

								// Now select the item
								if (item.isSelectable()) {
									// @ts-ignore
									toolbox.setSelectedItem(item);
								}
							}
						}
					}
				}
			} catch (error) {
				console.error(`Error selecting toolbox item for ${workspaceType}:`, error);
			}
		},
		[workspace, toolboxCache, workspaceType],
	);

	// Callback to reset the workspace zoom
	const resetWorkspaceZoom = useCallback(() => {
		if (workspace) {
			setTimeout(() => {
				svgResize(workspace);
				resetZoom(workspace, new PointerEvent('pointerdown', { bubbles: true }));
			}, 0);
		}
	}, [workspace]);

	return {
		onToolboxItemSelect,
		resetWorkspaceZoom,
		workspace,
	};
}
