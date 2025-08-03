import { useCallback, useEffect, useId, useRef, useState } from 'react';

import { svgResize } from 'blockly';

import { useStore } from '@nanostores/react';

import { SerialConnectionProvider } from '@/providers/SerialConnectionProvider';

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TooltipProvider } from '@/components/ui/tooltip';

import { PublicNavbar } from '@/components/react/navbar/public';
// import { SerialTerminal } from '@forth-workspace/SerialTerminal';
// import { SerialToolbar } from '@forth-workspace/SerialToolbar';
import { XtermTerminal, type XtermTerminalRef } from '@/components/react/xterm';

// Import our custom hooks
import { useBlocklyWorkspaceManager } from '@/hooks/useBlocklyWorkspaceManager';
import { useWorkspaceFileOperations } from '@/hooks/useWorkspaceFileOperations';

import { debounce } from '@forth-blockly/main/debounce';

import {
	CodeTerminalToggle,
	FileActionButtons,
	SaveResetButtons,
	WorkspaceToggle,
} from '@forth-workspace/ActionButtons';
import { CategoryItem } from '@forth-workspace/CategoryItem';
import { CodeDisplay } from '@forth-workspace/CodeDisplay';
import { CanvasDisplay } from '@forth-workspace/canvas';
import { SaveIndicator } from '@forth-workspace/SaveIndicator';
import { SerialConnection } from '@forth-workspace/SerialConnection';

import {
	$forthCode,
	$frameCode,
	$frameWorkspaceJson,
	$functionCode,
	$functionWorkspaceJson,
	defaultFrameWorkspaceJson,
	defaultFunctionWorkspaceJson,
	resetFrameWorkspaceJson,
	resetFunctionWorkspaceJson,
	updateFrameCode,
	updateFrameWorkspaceJson,
	updateFrameWorkspaceRef,
	updateFunctionCode,
	updateFunctionWorkspaceJson,
	updateFunctionWorkspaceRef,
} from '@forth-state';

import { FRAME_WORKSPACE_CONFIG, FUNCTION_WORKSPACE_CONFIG } from '@forth-blockly/config';

export function ForthWorkspace() {
	const [selectedValue, setSelectedValue] = useState<ForthBlockly.WorkspaceType>('frame');
	const [selectedBottomView, setSelectedBottomView] = useState('code');
	const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
	const [canvasCommands, setCanvasCommands] = useState<ForthCanvas.CanvasCommand[]>([]);
	const [frameSaved, setFrameSaved] = useState(false);
	const [functionSaved, setFunctionSaved] = useState(false);

	// Get state from nano stores
	const forthCode = useStore($forthCode);
	const frameCode = useStore($frameCode);
	const functionCode = useStore($functionCode);
	const frameWorkspaceJson = useStore($frameWorkspaceJson);
	const functionWorkspaceJson = useStore($functionWorkspaceJson);

	// Frame Workspace Setup
	const frameWorkspaceId = useId();
	const frameWorkspaceRef = useRef<HTMLDivElement>(null);

	// Function Workspace Setup
	const functionWorkspaceId = useId();
	const functionWorkspaceRef = useRef<HTMLDivElement>(null);

	// Terminal ref for triggering resize
	const terminalRef = useRef<XtermTerminalRef>(null);

	// Handle showing save indicator
	const handleFrameSaved = useCallback(() => {
		setFrameSaved(true);
		setTimeout(() => setFrameSaved(false), 2000);
	}, []);

	const handleFunctionSaved = useCallback(() => {
		setFunctionSaved(true);
		setTimeout(() => setFunctionSaved(false), 2000);
	}, []);

	// Initialize Frame Workspace
	const {
		workspace: frameWorkspace,
		resetWorkspaceZoom: resetFrameWorkspaceZoom,
		onToolboxItemSelect: onFrameToolboxItemSelect,
	} = useBlocklyWorkspaceManager({
		initialJson:
			frameWorkspaceJson === '{}'
				? defaultFrameWorkspaceJson
				: typeof frameWorkspaceJson === 'string'
					? JSON.parse(frameWorkspaceJson)
					: frameWorkspaceJson,
		onCanvasCommandsChange: setCanvasCommands,
		onCodeChange: (code) => {
			if (frameCode !== code) {
				updateFrameCode(code);
				handleFrameSaved();
			}
		},
		onWorkspaceJsonChange: (json) => {
			updateFrameWorkspaceJson(json);
			localStorage.setItem('frameWorkspaceState', json);
		},
		onWorkspaceRefChange: updateFrameWorkspaceRef,
		workspaceConfig: FRAME_WORKSPACE_CONFIG,
		workspaceRef: frameWorkspaceRef,
		workspaceType: 'frame',
	});

	// Initialize Function Workspace
	const {
		workspace: functionWorkspace,
		resetWorkspaceZoom: resetFunctionWorkspaceZoom,
		onToolboxItemSelect: onFunctionToolboxItemSelect,
	} = useBlocklyWorkspaceManager({
		initialJson:
			functionWorkspaceJson === '{}'
				? defaultFunctionWorkspaceJson
				: typeof functionWorkspaceJson === 'string'
					? JSON.parse(functionWorkspaceJson)
					: functionWorkspaceJson,
		onCodeChange: (code) => {
			if (functionCode !== code) {
				updateFunctionCode(code);
				handleFunctionSaved();
			}
		},
		onWorkspaceJsonChange: (json) => {
			updateFunctionWorkspaceJson(json);
			localStorage.setItem('functionWorkspaceState', json);
		},
		onWorkspaceRefChange: updateFunctionWorkspaceRef,
		workspaceConfig: FUNCTION_WORKSPACE_CONFIG,
		workspaceRef: functionWorkspaceRef,
		workspaceType: 'function',
	});

	// Initialize file operations hooks
	const {
		isExporting,
		isImporting,
		isSaving,
		lastSaveTime,
		fileInputRef,
		handleManualSave,
		handleExport,
		handleImportClick,
		handleFileImport,
		handleReset,
		setLastSaveTime,
	} = useWorkspaceFileOperations({
		defaultFrameWorkspaceJson,
		defaultFunctionWorkspaceJson,
		frameWorkspace,
		frameWorkspaceJson: frameWorkspaceJson as string,
		functionWorkspace,
		functionWorkspaceJson: functionWorkspaceJson as string,
		resetFrameWorkspaceJson,
		resetFunctionWorkspaceJson,
		updateFrameCode,
		updateFrameWorkspaceJson,
		updateFunctionCode,
		updateFunctionWorkspaceJson,
	});

	// Update last save time whenever a workspace is automatically saved
	useEffect(() => {
		if (frameSaved || functionSaved) {
			const now = new Date();
			const timeString = now.toLocaleTimeString();
			setLastSaveTime(timeString);
		}
	}, [frameSaved, functionSaved, setLastSaveTime]);

	// Reset zoom when switching workspaces
	useEffect(() => {
		if (selectedValue === 'frame') {
			if (frameWorkspace) {
				// Make sure the workspace is fully visible
				setTimeout(() => {
					svgResize(frameWorkspace);
					resetFrameWorkspaceZoom();
				}, 100);
			}
		} else if (selectedValue === 'function') {
			if (functionWorkspace) {
				// Make sure the workspace is fully visible
				setTimeout(() => {
					svgResize(functionWorkspace);
					resetFunctionWorkspaceZoom();
				}, 100);
			}
		}
	}, [
		selectedValue,
		frameWorkspace,
		functionWorkspace,
		resetFrameWorkspaceZoom,
		resetFunctionWorkspaceZoom,
	]);

	// Handle resize events
	const handleResize = debounce(() => {
		if (selectedValue === 'frame' && frameWorkspace) {
			setTimeout(() => {
				svgResize(frameWorkspace);
			}, 50);
		} else if (selectedValue === 'function' && functionWorkspace) {
			setTimeout(() => {
				svgResize(functionWorkspace);
			}, 50);
		}

		// Also trigger terminal resize
		if (terminalRef.current) {
			setTimeout(() => {
				terminalRef.current?.fit();
			}, 100);
		}
	}, 100).debouncedFunction;

	// Helper function to toggle category expansion
	const toggleCategory = useCallback((categoryName: string) => {
		setExpandedCategories((prev) => ({
			...prev,
			[categoryName]: !prev[categoryName],
		}));
	}, []);

	// Handle save button click
	const handleSaveClick = useCallback(() => {
		handleManualSave(selectedValue);

		if (selectedValue === 'frame') {
			handleFrameSaved();
		} else {
			handleFunctionSaved();
		}
	}, [selectedValue, handleManualSave, handleFrameSaved, handleFunctionSaved]);

	return (
		<SerialConnectionProvider>
			<div className="flex h-screen w-full flex-col">
				<PublicNavbar />
				<div className="relative flex h-full w-full flex-col md:flex-row">
					<ResizablePanelGroup direction="horizontal">
						<ResizablePanel defaultSize={70} maxSize={80} minSize={70} onResize={handleResize}>
							<div className="max-[60%] h-full w-full">
								<div className="relative flex-1 h-full w-full">
									{/* Workspace toggle */}
									<WorkspaceToggle onValueChange={setSelectedValue} selectedValue={selectedValue} />

									{/* File operation buttons */}
									<FileActionButtons
										isExporting={isExporting}
										isImporting={isImporting}
										isSaving={isSaving}
										lastSaveTime={lastSaveTime}
										onExport={handleExport}
										onImportClick={handleImportClick}
									/>

									{/* Save and reset buttons */}
									<SaveResetButtons
										isExporting={isExporting}
										isSaving={isSaving}
										lastSaveTime={lastSaveTime}
										onReset={handleReset}
										onSave={handleSaveClick}
									/>

									{/* Frame Workspace Panel */}
									<div
										className={`absolute inset-0 h-full w-full ${selectedValue !== 'frame' ? 'hidden' : ''}`}
									>
										<div className="flex flex-1  flex-row  h-full">
											{/* Left Toolbar */}
											<div className="flex flex-col justify-between border-r-2 border-secondary/40 bg-background/95 backdrop-blur-md w-32 overflow-hidden transition-all duration-300 shadow-sm">
												{/* Scrollable toolbox */}
												<ScrollArea className="flex-grow h-full">
													<div className="flex flex-col">
														<TooltipProvider>
															{FRAME_WORKSPACE_CONFIG.toolbox.contents.map(
																(cat: any, i: number) => (
																	<CategoryItem
																		category={cat}
																		expandedCategories={expandedCategories}
																		key={`frame-cat-${cat.name}-${i}`}
																		onSelect={onFrameToolboxItemSelect}
																		toggleCategory={toggleCategory}
																		workspaceType="frame"
																	/>
																),
															)}
														</TooltipProvider>
													</div>
												</ScrollArea>
											</div>
											<div
												className="h-full w-full"
												id={frameWorkspaceId}
												key={frameWorkspaceId}
												ref={frameWorkspaceRef}
											/>
										</div>
									</div>

									{/* Function Workspace Panel */}
									<div
										className={`absolute inset-0 h-full w-full ${selectedValue !== 'function' ? 'hidden' : ''}`}
									>
										<div className="flex flex-1 w-full flex-row items-stretch h-full">
											{/* Left Toolbar */}
											<div className="flex flex-col justify-between border-r-2 border-secondary/40 bg-background/95 backdrop-blur-md w-32 overflow-hidden transition-all duration-300 shadow-sm">
												{/* Scrollable toolbox */}
												<ScrollArea className="h-full">
													<div className="flex flex-col">
														<TooltipProvider>
															{FUNCTION_WORKSPACE_CONFIG.toolbox.contents.map(
																(cat: any, i: number) => (
																	<CategoryItem
																		category={cat}
																		expandedCategories={expandedCategories}
																		key={`function-cat-${cat.name}-${i}`}
																		onSelect={onFunctionToolboxItemSelect}
																		toggleCategory={toggleCategory}
																		workspaceType="function"
																	/>
																),
															)}
														</TooltipProvider>
													</div>
												</ScrollArea>
											</div>
											<div
												className="h-full w-full"
												id={functionWorkspaceId}
												key={functionWorkspaceId}
												ref={functionWorkspaceRef}
											/>
										</div>
									</div>
								</div>
							</div>
						</ResizablePanel>
						<ResizableHandle withHandle />
						<ResizablePanel defaultSize={30} maxSize={30} minSize={20} onResize={handleResize}>
							<ResizablePanelGroup direction="vertical">
								<div className="h-full w-full flex flex-col space-y-2 bg-gradient-to-b from-background/80 to-background">
									<ResizablePanel defaultSize={60} maxSize={70} minSize={40}>
										<div className="rounded-xl border bg-card shadow-sm transition-all duration-300 hover:shadow-md m-1">
											<div className="flex items-center justify-between border-b px-4 py-1 bg-muted/30">
												<h3 className="text-lg font-medium">Display Canvas</h3>
												<SerialConnection />
											</div>
											<div className="p-1 h-full">
												<div className="overflow-hidden rounded-lg border bg-muted/30 h-full flex items-center justify-center">
													<CanvasDisplay commands={canvasCommands} screenColor="#0000ff" />
												</div>
											</div>
										</div>
									</ResizablePanel>
									<ResizableHandle withHandle />
									<ResizablePanel defaultSize={40} maxSize={60} minSize={30}>
										<div className="flex flex-col h-full">
											{/* Toggle for Code/Terminal */}
											<CodeTerminalToggle
												onValueChange={setSelectedBottomView}
												selectedValue={selectedBottomView}
											/>

											{/* Serial Command Toolbar
											<div className="mx-1">
												<SerialToolbar
													code={forthCode}
													showStatusIcon={false}
													showStatusText={false}
												/>
											</div> */}

											{/* Conditional View Display */}
											<div className="flex-1 min-h-0 m-1">
												<div
													className={`flex-1 min-h-0 h-full ${selectedBottomView !== 'code' ? 'hidden' : ''}`}
												>
													<CodeDisplay
														code={forthCode}
														title={`${selectedValue === 'frame' ? 'Frame' : 'Function'} Forth Code`}
													/>
												</div>
												<div
													className={`flex-1 min-h-0 h-full ${selectedBottomView !== 'terminal' ? 'hidden' : ''}`}
												>
													<XtermTerminal ref={terminalRef} />
												</div>
											</div>
										</div>
									</ResizablePanel>
								</div>
							</ResizablePanelGroup>
						</ResizablePanel>
					</ResizablePanelGroup>
				</div>
				{/* Hidden file input for importing workspaces */}
				<input
					accept=".json"
					aria-label="Import workspaces"
					className="hidden"
					onChange={handleFileImport}
					ref={fileInputRef}
					type="file"
				/>
				{/* Save indicator - shows when either workspace is saved */}
				<SaveIndicator isVisible={frameSaved || functionSaved} />
			</div>
		</SerialConnectionProvider>
	);
}
