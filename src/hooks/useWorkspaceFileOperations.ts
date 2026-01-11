import { useCallback, useEffect, useRef, useState } from 'react';

import { Events, serialization, svgResize, type WorkspaceSvg } from 'blockly';

import { useStore } from '@nanostores/react';

import { updateGadgetsFromFrameWorkspace } from '@/components/react/Blockly/blocks/setup/design-setup';

import { forthGenerator } from '@forth-blockly/code-generator';

import { $currentFilename, updateCurrentFilename } from '@forth-state';

interface UseWorkspaceFileOperationsProps {
	frameWorkspace: WorkspaceSvg | null;
	functionWorkspace: WorkspaceSvg | null;
	frameWorkspaceJson: string;
	functionWorkspaceJson: string;
	updateFrameCode: (code: string) => void;
	updateFunctionCode: (code: string) => void;
	updateFrameWorkspaceJson: (json: string) => void;
	updateFunctionWorkspaceJson: (json: string) => void;
	resetFrameWorkspaceJson: () => void;
	resetFunctionWorkspaceJson: () => void;
	defaultFrameWorkspaceJson: any;
	defaultFunctionWorkspaceJson: any;
}

export function useWorkspaceFileOperations({
	frameWorkspace,
	functionWorkspace,
	frameWorkspaceJson,
	functionWorkspaceJson,
	updateFrameCode,
	updateFunctionCode,
	updateFrameWorkspaceJson,
	updateFunctionWorkspaceJson,
	resetFrameWorkspaceJson,
	resetFunctionWorkspaceJson,
	defaultFrameWorkspaceJson,
	defaultFunctionWorkspaceJson,
}: UseWorkspaceFileOperationsProps) {
	const [isExporting, setIsExporting] = useState(false);
	const [isImporting, setIsImporting] = useState(false);
	const [isSaving, setIsSaving] = useState(false);
	const [lastSaveTime, setLastSaveTime] = useState<string>('');
	const fileInputRef = useRef<HTMLInputElement>(null);

	// Get current filename from store
	const currentFilename = useStore($currentFilename);

	// Update last save time on mount
	useEffect(() => {
		const now = new Date();
		const timeString = now.toLocaleTimeString();
		setLastSaveTime(timeString);
	}, []);

	// Handle saving current workspace
	const handleManualSave = useCallback(
		(selectedWorkspace: ForthBlockly.WorkspaceType) => {
			setIsSaving(true);
			try {
				const currentWorkspace = selectedWorkspace === 'frame' ? frameWorkspace : functionWorkspace;

				if (currentWorkspace) {
					// Save the current workspace
					const state = serialization.workspaces.save(currentWorkspace);
					const stateJson = JSON.stringify(state);

					if (selectedWorkspace === 'frame') {
						updateFrameWorkspaceJson(stateJson);
						localStorage.setItem('frameWorkspaceState', stateJson);
					} else {
						updateFunctionWorkspaceJson(stateJson);
						localStorage.setItem('functionWorkspaceState', stateJson);
					}

					// Update last save time
					const now = new Date();
					const timeString = now.toLocaleTimeString();
					setLastSaveTime(timeString);
				}
			} catch (error) {
				console.error('Failed to save workspace:', error);
			} finally {
				setIsSaving(false);
			}
		},
		[frameWorkspace, functionWorkspace, updateFrameWorkspaceJson, updateFunctionWorkspaceJson],
	);

	// Function to handle exporting both workspaces
	const handleExport = useCallback(() => {
		setIsExporting(true);
		try {
			// Make sure both workspaces are up to date
			if (frameWorkspace && functionWorkspace) {
				// Create the export object with both workspace states and filename
				const exportData = {
					exportDate: new Date().toISOString(),
					filename: currentFilename,
					frameWorkspace:
						typeof frameWorkspaceJson === 'string'
							? JSON.parse(frameWorkspaceJson)
							: frameWorkspaceJson,
					functionWorkspace:
						typeof functionWorkspaceJson === 'string'
							? JSON.parse(functionWorkspaceJson)
							: functionWorkspaceJson,
					version: '1.0',
				};

				// Convert to JSON and create a blob
				const jsonString = JSON.stringify(exportData, null, 2);
				const blob = new Blob([jsonString], { type: 'application/json' });

				// Create a download link and trigger it
				const url = URL.createObjectURL(blob);
				const a = document.createElement('a');
				a.href = url;
				// Use current filename for download, fallback to date-based name
				const sanitizedFilename = currentFilename.replace(/[^a-z0-9]/gi, '_').toLowerCase();
				a.download = `${sanitizedFilename || 'stem-stacks-workspaces'}-${new Date().toISOString().slice(0, 10)}.json`;
				document.body.appendChild(a);
				a.click();

				// Clean up
				document.body.removeChild(a);
				URL.revokeObjectURL(url);

				// Show feedback
				const now = new Date();
				const timeString = now.toLocaleTimeString();
				setLastSaveTime(`Exported: ${timeString}`);
			}
		} catch (error) {
			console.error('Failed to export workspaces:', error);
		} finally {
			setIsExporting(false);
		}
	}, [
		frameWorkspace,
		functionWorkspace,
		frameWorkspaceJson,
		functionWorkspaceJson,
		currentFilename,
	]);

	// Function to trigger file selector
	const handleImportClick = useCallback(() => {
		if (fileInputRef.current) {
			fileInputRef.current.click();
		}
	}, []);

	// Function to handle the file import
	const handleFileImport = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			const file = e.target.files?.[0];
			if (!file) return;

			setIsImporting(true);
			const reader = new FileReader();

			reader.onload = (event) => {
				try {
					const jsonData = JSON.parse(event.target?.result as string);

					// Validate the imported data
					if (!jsonData.frameWorkspace || !jsonData.functionWorkspace) {
						throw new Error('Invalid workspace data format');
					}

					// Update filename if present in imported data
					if (jsonData.filename) {
						updateCurrentFilename(jsonData.filename);
					} else {
						// If no filename in import, extract from file name
						const fileName = file.name.replace(/\.json$/, '').replace(/_/g, ' ');
						updateCurrentFilename(fileName || 'Imported Project');
					}

					// First, update the frame workspace
					if (frameWorkspace) {
						// Clear the workspace first
						frameWorkspace.clear();
						// Disable events during import to prevent populateBlockPort from overriding imported values
						Events.disable();
						try {
							// Then load the imported state
							serialization.workspaces.load(jsonData.frameWorkspace, frameWorkspace);
						} finally {
							// Always re-enable events
							Events.enable();
						}
						svgResize(frameWorkspace);

						// Update state and localStorage
						const frameState = serialization.workspaces.save(frameWorkspace);
						// Store the state in the store as a string
						updateFrameWorkspaceJson(JSON.stringify(frameState));
						localStorage.setItem('frameWorkspaceState', JSON.stringify(frameState));

						// Update generated code
						const frameGeneratedCode = forthGenerator.workspaceToCode(frameWorkspace);
						updateFrameCode(frameGeneratedCode);

						// Update gadgets in function workspace based on frame workspace
						updateGadgetsFromFrameWorkspace();
					}
					// Then, update the function workspace
					setTimeout(() => {
						if (functionWorkspace) {
							// Clear the workspace first
							functionWorkspace.clear();
							// Disable events during import to prevent populateBlockPort from overriding imported values
							Events.disable();
							try {
								// Then load the imported state
								serialization.workspaces.load(jsonData.functionWorkspace, functionWorkspace);
							} finally {
								// Always re-enable events
								Events.enable();
							}
							svgResize(functionWorkspace);

							// Update state and localStorage
							const functionState = serialization.workspaces.save(functionWorkspace);
							// Store the state in the store as a string
							updateFunctionWorkspaceJson(JSON.stringify(functionState));
							localStorage.setItem('functionWorkspaceState', JSON.stringify(functionState));

							// Update generated code
							const functionGeneratedCode = forthGenerator.workspaceToCode(functionWorkspace);
							updateFunctionCode(functionGeneratedCode);
						}

						// Update last save time
						const now = new Date();
						const timeString = now.toLocaleTimeString();
						setLastSaveTime(`Imported: ${timeString}`);
						setIsImporting(false);
					}, 100);
				} catch (error) {
					console.error('Failed to import workspaces:', error);
					setIsImporting(false);
				}
			};

			reader.onerror = () => {
				console.error('Error reading file');
				setIsImporting(false);
			};

			reader.readAsText(file);

			// Reset the input to allow importing the same file again
			e.target.value = '';
		},
		[
			frameWorkspace,
			functionWorkspace,
			updateFrameWorkspaceJson,
			updateFunctionWorkspaceJson,
			updateFrameCode,
			updateFunctionCode,
		],
	);

	// Function to handle workspace reset
	const handleReset = useCallback(async () => {
		// Show confirmation dialog
		if (
			window.confirm('Are you sure you want to reset all workspaces? This action cannot be undone.')
		) {
			// Reset workspace JSON state stores
			resetFrameWorkspaceJson();
			resetFunctionWorkspaceJson();

			// Reset filename to default
			updateCurrentFilename('Untitled Project');

			// Clear and reinitialize the actual workspaces
			if (frameWorkspace) {
				frameWorkspace.clear();
				// Disable events during reset to prevent any unintended side effects
				Events.disable();
				try {
					serialization.workspaces.load(defaultFrameWorkspaceJson, frameWorkspace);
				} finally {
					Events.enable();
				}
				svgResize(frameWorkspace);

				// Regenerate code for frame workspace
				const frameGeneratedCode = forthGenerator.workspaceToCode(frameWorkspace);
				updateFrameCode(frameGeneratedCode);

				// Update gadgets in function workspace based on frame workspace
				updateGadgetsFromFrameWorkspace();
			}

			if (functionWorkspace) {
				functionWorkspace.clear();
				// Disable events during reset to prevent any unintended side effects
				Events.disable();
				try {
					serialization.workspaces.load(defaultFunctionWorkspaceJson, functionWorkspace);
				} finally {
					Events.enable();
				}
				svgResize(functionWorkspace);

				// Regenerate code for function workspace
				const functionGeneratedCode = forthGenerator.workspaceToCode(functionWorkspace);
				updateFunctionCode(functionGeneratedCode);
			}

			// Update last save time
			const now = new Date();
			const timeString = now.toLocaleTimeString();
			setLastSaveTime(`Reset: ${timeString}`);
		}
	}, [
		frameWorkspace,
		functionWorkspace,
		resetFrameWorkspaceJson,
		resetFunctionWorkspaceJson,
		updateFrameCode,
		updateFunctionCode,
		defaultFrameWorkspaceJson,
		defaultFunctionWorkspaceJson,
	]);

	return {
		fileInputRef,
		handleExport,
		handleFileImport,
		handleImportClick,
		handleManualSave,
		handleReset,
		isExporting,
		isImporting,
		isSaving,
		lastSaveTime,
		setLastSaveTime,
	};
}
