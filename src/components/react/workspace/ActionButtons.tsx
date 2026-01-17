import type { Dispatch, SetStateAction } from 'react';

import { Download, RefreshCw, Upload } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

import { cn } from '@/lib/utils';

interface WorkspaceToggleProps {
	selectedValue: ForthBlockly.WorkspaceType;
	onValueChange: Dispatch<SetStateAction<ForthBlockly.WorkspaceType>>;
}

export const WorkspaceToggle = ({ selectedValue, onValueChange }: WorkspaceToggleProps) => {
	return (
		<div className="workspace-toggle-controls absolute top-6 left-1/2 -translate-x-1/2 z-[60] md:top-6 md:left-1/2 md:-translate-x-1/2 max-md:top-4 max-md:scale-95">
			<div className="relative group">
				{/* Animated background gradient */}
				<div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 blur-2xl rounded-full animate-gradient group-hover:from-purple-500/30 group-hover:via-blue-500/30 group-hover:to-purple-500/30 transition-colors duration-500"></div>

				{/* Glass effect container */}
				<div className="relative backdrop-blur-xl rounded-full p-1.5 shadow-lg shadow-purple-500/5 dark:shadow-purple-500/10 border border-white/20 dark:border-white/10 bg-white/80 dark:bg-black/50 group-hover:bg-white/90 dark:group-hover:bg-black/60 transition-all duration-500">
					<ToggleGroup
						className="relative rounded-full flex items-center"
						onValueChange={(value) => {
							if (value) onValueChange(value as ForthBlockly.WorkspaceType);
						}}
						type="single"
						value={selectedValue}
					>
						<ToggleGroupItem
							aria-label="Toggle frame"
							className={cn(
								'relative px-6 sm:px-10 py-2.5 rounded-full transition-all duration-500',
								'text-sm sm:text-base font-semibold tracking-wide',
								'text-zinc-700 dark:text-zinc-200',
								'data-[state=on]:bg-gradient-to-r data-[state=on]:from-purple-500 data-[state=on]:via-blue-500 data-[state=on]:to-purple-500',
								'data-[state=on]:text-white data-[state=on]:shadow-lg',
								'data-[state=on]:shadow-purple-500/25',
								'hover:bg-zinc-100/80 dark:hover:bg-zinc-800/50',
								'data-[state=on]:hover:shadow-purple-500/40',
								'data-[state=on]:hover:translate-y-[-1px]',
								'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50',
								'active:scale-[0.98] transition-transform',
								'select-none',
							)}
							value="frame"
						>
							Design
						</ToggleGroupItem>
						<ToggleGroupItem
							aria-label="Toggle function"
							className={cn(
								'relative px-6 sm:px-10 py-2.5 rounded-full transition-all duration-500',
								'text-sm sm:text-base font-semibold tracking-wide',
								'text-zinc-700 dark:text-zinc-200',
								'data-[state=on]:bg-gradient-to-r data-[state=on]:from-purple-500 data-[state=on]:via-blue-500 data-[state=on]:to-purple-500',
								'data-[state=on]:text-white data-[state=on]:shadow-lg',
								'data-[state=on]:shadow-purple-500/25',
								'hover:bg-zinc-100/80 dark:hover:bg-zinc-800/50',
								'data-[state=on]:hover:shadow-purple-500/40',
								'data-[state=on]:hover:translate-y-[-1px]',
								'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50',
								'active:scale-[0.98] transition-transform',
								'select-none',
							)}
							value="function"
						>
							Build
						</ToggleGroupItem>
					</ToggleGroup>
				</div>
			</div>
		</div>
	);
};

interface FileActionButtonsProps {
	onExport: () => void;
	onImportClick: () => void;
	isExporting: boolean;
	isImporting: boolean;
	isSaving: boolean;
	lastSaveTime: string;
}

export const FileActionButtons = ({
	onExport,
	onImportClick,
	isExporting,
	isImporting,
	isSaving,
	lastSaveTime,
}: FileActionButtonsProps) => {
	return (
		<div className="file-action-controls absolute top-6 right-6 z-[60] md:top-6 md:right-6 max-md:top-4 max-md:right-2 max-md:scale-95">
			<div className="relative group">
				{/* Animated background gradient */}
				<div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 blur-2xl rounded-full animate-gradient group-hover:from-purple-500/30 group-hover:via-blue-500/30 group-hover:to-purple-500/30 transition-colors duration-500"></div>

				{/* Glass effect container */}
				<div className="relative backdrop-blur-xl rounded-full p-1 shadow-lg shadow-purple-500/5 dark:shadow-purple-500/10 border border-white/20 dark:border-white/10 bg-white/80 dark:bg-black/50 group-hover:bg-white/90 dark:group-hover:bg-black/60 transition-all duration-500">
					<div className="flex items-center">
						{/* Export Button */}
						<Button
							className={cn(
								'relative h-9 px-3 rounded-l-full transition-all duration-500',
								'text-sm font-medium',
								'text-white',
								'bg-gradient-to-r from-blue-500 to-indigo-500',
								'shadow-blue-500/25',
								'hover:shadow-blue-500/40',
								'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/50',
								'active:scale-[0.98] transition-transform',
								'flex items-center justify-center gap-1',
								'border-r border-white/10',
								isSaving && 'opacity-70',
							)}
							disabled={isExporting}
							onClick={onExport}
							title={`Last saved: ${lastSaveTime}`}
						>
							<Download className="h-4 w-4" />
							<span className="hidden sm:inline">SAVE</span>
						</Button>

						{/* Import Button */}
						<Button
							className={cn(
								'relative h-9 px-3 rounded-r-full transition-all duration-500',
								'text-sm font-medium',
								'text-white',
								'bg-gradient-to-r from-violet-500 to-purple-500',
								'shadow-purple-500/25',
								'hover:shadow-purple-500/40',
								'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/50',
								'active:scale-[0.98] transition-transform',
								'flex items-center justify-center gap-1',
								isImporting && 'opacity-70',
							)}
							disabled={isImporting}
							onClick={onImportClick}
							title="Import both workspaces"
						>
							<Upload className="h-4 w-4" />
							<span className="hidden sm:inline">LOAD</span>
						</Button>
					</div>

					{/* Timestamp tooltip */}
					{lastSaveTime && (
						<div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
							<div className="text-xs font-medium bg-white/80 dark:bg-black/70 backdrop-blur-sm rounded-md px-3 py-1.5 text-zinc-700 dark:text-zinc-200 border border-white/10 dark:border-white/5 shadow-sm whitespace-nowrap">
								Last saved: {lastSaveTime}
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

interface SaveResetButtonsProps {
	onSave: () => void;
	onReset: () => void;
	isSaving: boolean;
	isExporting: boolean;
	lastSaveTime: string;
}

export const SaveResetButtons = ({
	onReset,

	lastSaveTime,
}: SaveResetButtonsProps) => {
	return (
		<div className="absolute top-20 right-6 z-50 md:top-20 md:right-6 max-md:top-20 max-md:right-2 max-md:scale-90">
			<div className="relative group">
				{/* Animated background gradient */}
				<div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 blur-2xl rounded-full animate-gradient group-hover:from-purple-500/30 group-hover:via-blue-500/30 group-hover:to-purple-500/30 transition-colors duration-500"></div>

				{/* Glass effect container */}
				<div className="relative backdrop-blur-xl rounded-full p-1 shadow-lg shadow-purple-500/5 dark:shadow-purple-500/10 border border-white/20 dark:border-white/10 bg-white/80 dark:bg-black/50 group-hover:bg-white/90 dark:group-hover:bg-black/60 transition-all duration-500">
					<div className="flex items-center">
						{/* <Button
							className={cn(
								'relative h-9 px-3 rounded-l-full transition-all duration-500',
								'text-sm font-medium',
								'text-white',
								'bg-gradient-to-r from-green-600 to-emerald-600',
								'shadow-green-500/25',
								'hover:shadow-green-500/40',
								'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/50',
								'active:scale-[0.98] transition-transform',
								'flex items-center justify-center gap-1',
								'border-r border-white/10',
								isExporting && 'opacity-70',
							)}
							disabled={isSaving}
							onClick={onSave}
							title="Save current workspace"
						>
							<CheckCircle className="h-4 w-4" />
							<span className="hidden sm:inline">Save</span>
						</Button> */}

						{/* Reset Button */}
						<Button
							className={cn(
								//'relative h-9 px-3 rounded-r-full transition-all duration-500',
								'relative h-9 px-3 rounded-full transition-all duration-500',
								'text-sm font-medium',
								'text-white',
								'bg-gradient-to-r from-red-600 to-rose-600',
								'shadow-red-500/25',
								'hover:shadow-red-500/40',
								'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50',
								'active:scale-[0.98] transition-transform',
								'flex items-center justify-center gap-1',
							)}
							onClick={onReset}
							title="Reset all workspaces and refresh page"
						>
							<RefreshCw className="h-4 w-4" />
							<span className="hidden sm:inline">Reset StemStacks</span>
						</Button>
					</div>

					{/* Timestamp tooltip */}
					{lastSaveTime && (
						<div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
							<div className="text-xs font-medium bg-white/80 dark:bg-black/70 backdrop-blur-sm rounded-md px-3 py-1.5 text-zinc-700 dark:text-zinc-200 border border-white/10 dark:border-white/5 shadow-sm whitespace-nowrap">
								Last saved: {lastSaveTime}
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

interface ViewToggleProps {
	selectedValue: string;
	onValueChange: Dispatch<SetStateAction<string>>;
}

export const CodeTerminalToggle = ({ selectedValue, onValueChange }: ViewToggleProps) => {
	return (
		<div className="flex justify-center py-2">
			<div className="relative group">
				{/* Animated background gradient */}
				<div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 blur-2xl rounded-full animate-gradient group-hover:from-purple-500/30 group-hover:via-blue-500/30 group-hover:to-purple-500/30 transition-colors duration-500"></div>

				{/* Glass effect container */}
				<div className="relative backdrop-blur-xl rounded-full p-1 shadow-lg shadow-purple-500/5 dark:shadow-purple-500/10 border border-white/20 dark:border-white/10 bg-white/80 dark:bg-black/50 group-hover:bg-white/90 dark:group-hover:bg-black/60 transition-all duration-500">
					<ToggleGroup
						className="relative rounded-full flex items-center"
						onValueChange={(value) => {
							if (value) onValueChange(value);
						}}
						type="single"
						value={selectedValue}
					>
						<ToggleGroupItem
							aria-label="Toggle code"
							className={cn(
								'relative px-5 py-1.5 rounded-full transition-all duration-500',
								'text-xs font-semibold tracking-wide',
								'text-zinc-700 dark:text-zinc-200',
								'data-[state=on]:bg-gradient-to-r data-[state=on]:from-blue-500 data-[state=on]:via-indigo-500 data-[state=on]:to-blue-500',
								'data-[state=on]:text-white data-[state=on]:shadow-lg',
								'data-[state=on]:shadow-blue-500/25',
								'hover:bg-zinc-100/80 dark:hover:bg-zinc-800/50',
								'data-[state=on]:hover:shadow-blue-500/40',
								'data-[state=on]:hover:translate-y-[-1px]',
								'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50',
								'active:scale-[0.98] transition-transform',
								'select-none',
							)}
							value="code"
						>
							Code
						</ToggleGroupItem>
						<ToggleGroupItem
							aria-label="Toggle terminal"
							className={cn(
								'relative px-5 py-1.5 rounded-full transition-all duration-500',
								'text-xs font-semibold tracking-wide',
								'text-zinc-700 dark:text-zinc-200',
								'data-[state=on]:bg-gradient-to-r data-[state=on]:from-green-500 data-[state=on]:via-emerald-500 data-[state=on]:to-green-500',
								'data-[state=on]:text-white data-[state=on]:shadow-lg',
								'data-[state=on]:shadow-green-500/25',
								'hover:bg-zinc-100/80 dark:hover:bg-zinc-800/50',
								'data-[state=on]:hover:shadow-green-500/40',
								'data-[state=on]:hover:translate-y-[-1px]',
								'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/50',
								'active:scale-[0.98] transition-transform',
								'select-none',
							)}
							value="terminal"
						>
							Terminal
						</ToggleGroupItem>
					</ToggleGroup>
				</div>
			</div>
		</div>
	);
};

interface ContentViewerProps {
	selectedValue: string;
	onValueChange: Dispatch<SetStateAction<string>>;
	title: string;
	codeContent: React.ReactNode;
	terminalContent: React.ReactNode;
}

export const ContentViewer = ({
	selectedValue,
	onValueChange,
	title,
	codeContent,
	terminalContent,
}: ContentViewerProps) => {
	return (
		<div className="h-full flex flex-col rounded-xl border bg-card shadow-sm">
			{/* Top Bar with Title and Toggle */}
			<div className="flex-shrink-0 flex items-center justify-between border-b px-4 py-2 bg-muted/30 rounded-t-xl">
				<h3 className="text-base font-medium text-foreground">
					{selectedValue === 'code' ? title : 'Terminal'}
				</h3>

				{/* Toggle Group */}
				<div className="relative group">
					{/* Animated background gradient */}
					<div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 blur-2xl rounded-full animate-gradient group-hover:from-purple-500/30 group-hover:via-blue-500/30 group-hover:to-purple-500/30 transition-colors duration-500"></div>

					{/* Glass effect container */}
					<div className="relative backdrop-blur-xl rounded-full p-0.5 shadow-lg shadow-purple-500/5 dark:shadow-purple-500/10 border border-white/20 dark:border-white/10 bg-white/80 dark:bg-black/50 group-hover:bg-white/90 dark:group-hover:bg-black/60 transition-all duration-500">
						<ToggleGroup
							className="relative rounded-full flex items-center"
							onValueChange={(value) => {
								if (value) onValueChange(value);
							}}
							type="single"
							value={selectedValue}
						>
							<ToggleGroupItem
								aria-label="Toggle code"
								className={cn(
									'relative px-3 py-1 rounded-full transition-all duration-500',
									'text-xs font-semibold tracking-wide',
									'text-zinc-700 dark:text-zinc-200',
									'data-[state=on]:bg-gradient-to-r data-[state=on]:from-blue-500 data-[state=on]:via-indigo-500 data-[state=on]:to-blue-500',
									'data-[state=on]:text-white data-[state=on]:shadow-lg',
									'data-[state=on]:shadow-blue-500/25',
									'hover:bg-zinc-100/80 dark:hover:bg-zinc-800/50',
									'data-[state=on]:hover:shadow-blue-500/40',
									'data-[state=on]:hover:translate-y-[-1px]',
									'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50',
									'active:scale-[0.98] transition-transform',
									'select-none',
								)}
								value="code"
							>
								Code
							</ToggleGroupItem>
							<ToggleGroupItem
								aria-label="Toggle terminal"
								className={cn(
									'relative px-3 py-1 rounded-full transition-all duration-500',
									'text-xs font-semibold tracking-wide',
									'text-zinc-700 dark:text-zinc-200',
									'data-[state=on]:bg-gradient-to-r data-[state=on]:from-green-500 data-[state=on]:via-emerald-500 data-[state=on]:to-green-500',
									'data-[state=on]:text-white data-[state=on]:shadow-lg',
									'data-[state=on]:shadow-green-500/25',
									'hover:bg-zinc-100/80 dark:hover:bg-zinc-800/50',
									'data-[state=on]:hover:shadow-green-500/40',
									'data-[state=on]:hover:translate-y-[-1px]',
									'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/50',
									'active:scale-[0.98] transition-transform',
									'select-none',
								)}
								value="terminal"
							>
								Terminal
							</ToggleGroupItem>
						</ToggleGroup>
					</div>
				</div>
			</div>

			{/* Content Area */}
			<div className="flex-1 min-h-0">
				{/* Code View */}
				<div className={`h-full ${selectedValue !== 'code' ? 'hidden' : ''}`}>{codeContent}</div>

				{/* Terminal View */}
				<div className={`h-full ${selectedValue !== 'terminal' ? 'hidden' : ''}`}>
					{terminalContent}
				</div>
			</div>
		</div>
	);
};
