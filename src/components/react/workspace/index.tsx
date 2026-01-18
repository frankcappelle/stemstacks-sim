import { useCallback, useEffect, useId, useRef, useState } from 'react';

import { svgResize } from 'blockly';

import { useStore } from '@nanostores/react';

import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TooltipProvider } from '@/components/ui/tooltip';

import { PublicNavbar } from '@/components/react/navbar/public';
import { EditableFilename } from '@/components/react/workspace/EditableFilename';
import { XtermTerminal, type XtermTerminalRef } from '@/components/react/xterm';

// Import our custom hooks
import { useBlocklyWorkspaceManager } from '@/hooks/useBlocklyWorkspaceManager';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useWorkspaceFileOperations } from '@/hooks/useWorkspaceFileOperations';

import { debounce } from '@forth-blockly/main/debounce';

import {
	ContentViewer,
	FileActionButtons,
	SaveResetButtons,
	WorkspaceToggle,
} from '@forth-workspace/ActionButtons';
import { CategoryItem } from '@forth-workspace/CategoryItem';
import { CodeDisplay } from '@forth-workspace/CodeDisplay';
import { CanvasDisplay } from '@forth-workspace/canvas';
import { SaveIndicator } from '@forth-workspace/SaveIndicator';

import {
	$currentFilename,
	$forthCode,
	$frameCode,
	$frameWorkspaceInitialized,
	$frameWorkspaceJson,
	$functionCode,
	$functionWorkspaceJson,
	defaultFrameWorkspaceJson,
	defaultFunctionWorkspaceJson,
	resetFrameWorkspaceJson,
	resetFunctionWorkspaceJson,
	updateCurrentFilename,
	updateFrameCode,
	updateFrameWorkspaceJson,
	updateFrameWorkspaceRef,
	updateFunctionCode,
	updateFunctionWorkspaceJson,
	updateFunctionWorkspaceRef,
} from '@forth-state';

import { FRAME_WORKSPACE_CONFIG, FUNCTION_WORKSPACE_CONFIG } from '@forth-blockly/config';
import { configureInfoIcon, installInfoIconPlugin } from '@forth-blockly/plugins';
import { registerPluginSaveToImage } from '@forth-blockly/plugins/save-to-image';

export function ForthWorkspace() {
	const isMobile = useMediaQuery('(max-width: 768px)');
	const [selectedValue, setSelectedValue] = useState<ForthBlockly.WorkspaceType>('frame');
	const [selectedBottomView, setSelectedBottomView] = useState('code');
	const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
	const [canvasCommands, setCanvasCommands] = useState<ForthCanvas.CanvasCommand[]>([]);
	const [frameSaved, setFrameSaved] = useState(false);
	const [functionSaved, setFunctionSaved] = useState(false);
	const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);

	// Get state from nano stores
	const currentFilename = useStore($currentFilename);
	const forthCode = useStore($forthCode);
	const frameCode = useStore($frameCode);
	const functionCode = useStore($functionCode);
	const frameWorkspaceJson = useStore($frameWorkspaceJson);
	const functionWorkspaceJson = useStore($functionWorkspaceJson);
	const frameWorkspaceInitialized = useStore($frameWorkspaceInitialized);

	// Frame Workspace Setup
	const frameWorkspaceId = useId();
	const frameWorkspaceRef = useRef<HTMLDivElement>(null);

	// Function Workspace Setup
	const functionWorkspaceId = useId();
	const functionWorkspaceRef = useRef<HTMLDivElement>(null);

	// Terminal ref for triggering resize
	const terminalRef = useRef<XtermTerminalRef>(null);

	// Help dialog state (shadcn)
	const [helpOpen, setHelpOpen] = useState(false);
	const [helpUrl, setHelpUrl] = useState<string | null>(null);

	// Configure and install Info Icon plugin on this workspace
	configureInfoIcon({
		onClick: ({ block }) => {
			const url = `https://stemstacks.org/help/#search=${block.type}`;
			setHelpUrl(url);
			setHelpOpen(true);
		},
		size: 16,
	});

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
		onInitComplete: (workspace) => {
			$frameWorkspaceInitialized.set(true);

			// Register the plugins here
			registerPluginSaveToImage(workspace, 4, 'block-design-');
			installInfoIconPlugin(workspace);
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

	// Initialize Function Workspace (only after frame workspace is ready)
	const {
		workspace: functionWorkspace,
		resetWorkspaceZoom: resetFunctionWorkspaceZoom,
		onToolboxItemSelect: onFunctionToolboxItemSelect,
	} = useBlocklyWorkspaceManager({
		initialJson: !frameWorkspaceInitialized
			? {} // Don't load until frame is ready
			: functionWorkspaceJson === '{}'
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
		onInitComplete: (workspace) => {
			// Register the plugins here
			registerPluginSaveToImage(workspace, 4, 'block-build-');
			installInfoIconPlugin(workspace);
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
		<div className="flex h-screen w-full flex-col overflow-x-hidden">
			<PublicNavbar />
			<div className="relative flex h-full w-full flex-col md:flex-row overflow-hidden">
				<ResizablePanelGroup direction={isMobile ? 'vertical' : 'horizontal'}>
					<ResizablePanel
						defaultSize={isMobile ? 50 : 70}
						maxSize={80}
						minSize={isMobile ? 30 : 70}
						onResize={handleResize}
					>
						<div className="h-full w-full">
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

								{/* --- TOP RIGHT BUTTONS --- */}
								<SaveResetButtons
									isExporting={isExporting}
									isSaving={isSaving}
									lastSaveTime={lastSaveTime}
									onReset={() => setIsResetDialogOpen(true)}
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
														{FRAME_WORKSPACE_CONFIG.toolbox.contents.map((cat: any, i: number) => (
															<CategoryItem
																category={cat}
																expandedCategories={expandedCategories}
																key={`frame-cat-${cat.name}-${i}`}
																onSelect={onFrameToolboxItemSelect}
																toggleCategory={toggleCategory}
																workspaceType="frame"
															/>
														))}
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
					<ResizablePanel
						defaultSize={isMobile ? 50 : 30}
						maxSize={isMobile ? 70 : 30}
						minSize={isMobile ? 20 : 20}
						onResize={handleResize}
					>
						<div className="h-full w-full flex flex-col bg-gradient-to-b from-background/80 to-background">
							{/* Fixed-size Canvas Section */}
							<div className="flex-shrink-0 p-1">
								<div className="rounded-xl border bg-card shadow-sm transition-all duration-300 hover:shadow-md">
									<div className="flex items-center justify-between border-b px-3 py-1.5 bg-muted/30">
										<EditableFilename
											filename={currentFilename}
											onFilenameChange={updateCurrentFilename}
										/>
									</div>
									<div className="p-8">
										<div className="overflow-hidden rounded-lg outline-black outline-10  h-[320px] w-[320px] mx-auto flex items-center justify-center">
											<CanvasDisplay commands={canvasCommands} screenColor="#0000ff" />
										</div>
									</div>
								</div>
							</div>

							{/* Flexible Terminal/Code Section */}
							<div className="flex-1 min-h-0 p-1">
								<ContentViewer
									codeContent={<CodeDisplay code={forthCode} title={currentFilename} />}
									onValueChange={setSelectedBottomView}
									selectedValue={selectedBottomView}
									terminalContent={<XtermTerminal code={forthCode} ref={terminalRef} />}
									title="StemStacks Code"
								/>
							</div>
						</div>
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

			{/* Help dialog (shadcn) - no padding/margins */}
			<Dialog onOpenChange={setHelpOpen} open={helpOpen}>
				<DialogContent className="max-w-[500px] h-[750px] p-0 gap-0 overflow-hidden">
					<DialogTitle className="hidden">Help</DialogTitle>
					<iframe
						allow="fullscreen; clipboard-read; clipboard-write;"
						className="h-full w-full border-0"
						referrerPolicy="no-referrer-when-downgrade"
						sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
						src={helpUrl ?? ''}
						title="StemStacks Help"
					/>
				</DialogContent>
			</Dialog>
			{/* Reset Confirmation Dialog */}
			<Dialog onOpenChange={setIsResetDialogOpen} open={isResetDialogOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Reset StemStacks?</DialogTitle>
						<DialogDescription>
							Are you sure you want to reset all workspaces? This action cannot be undone and will
							clear all your current work.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button onClick={() => setIsResetDialogOpen(false)} variant="outline">
							Cancel
						</Button>
						<Button
							onClick={() => {
								setIsResetDialogOpen(false);
								handleReset();
							}}
							variant="destructive"
						>
							Reset All
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
