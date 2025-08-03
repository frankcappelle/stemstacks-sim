import { Eraser, HardDriveDownload, Play, SendHorizontal, Square } from 'lucide-react';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

import { SerialConnection } from '@/components/react/workspace/SerialConnection';

import { useSerialCommands } from '@/hooks/useSerialCommands';

interface SerialToolbarProps {
	code?: string;
	showStatusText?: boolean;
	showStatusIcon?: boolean;
	activeTrigger?: boolean;
}

// Serial Toolbar Component
export const SerialToolbar = ({
	code = '',
	showStatusText = true,
	showStatusIcon = true,
	activeTrigger = true,
}: SerialToolbarProps) => {
	const { isConnected, startProgram, _stopProgram, clearScreen, postToDevice, sendToCube } =
		useSerialCommands();

	return (
		<div className="flex items-center justify-between px-3 py-2 border-1 rounded-2xl bg-muted/50">
			<div className="flex items-center space-x-3">
				<TooltipProvider>
					<Tooltip>
						<TooltipTrigger asChild>
							<button
								className={`p-2 rounded-md transition-all duration-200 flex items-center justify-center 
                  ${isConnected ? 'bg-orange-200 hover:bg-orange-300 border border-orange-300 hover:scale-110 active:scale-95 dark:bg-orange-800/60 dark:hover:bg-orange-700/60 dark:border-orange-700 dark:hover:scale-110 dark:active:scale-95' : 'opacity-50 cursor-not-allowed bg-muted'}`}
								disabled={!isConnected}
								onClick={() => sendToCube(code)}
								type="button"
							>
								<SendHorizontal className="h-6 w-6 text-orange-700 dark:text-orange-400" />
							</button>
						</TooltipTrigger>
						<TooltipContent>
							<p>Send to Cube</p>
						</TooltipContent>
					</Tooltip>
				</TooltipProvider>

				<TooltipProvider>
					<Tooltip>
						<TooltipTrigger asChild>
							<button
								className={`p-2 rounded-md transition-all duration-200 flex items-center justify-center 
                  ${isConnected ? 'bg-green-200 hover:bg-green-300 border border-green-300 hover:scale-110 active:scale-95 dark:bg-green-800/60 dark:hover:bg-green-700/60 dark:border-green-700 dark:hover:scale-110 dark:active:scale-95' : 'opacity-50 cursor-not-allowed bg-muted'}`}
								disabled={!isConnected}
								onClick={startProgram}
								type="button"
							>
								<Play className="h-6 w-6 text-green-700 dark:text-green-400" />
							</button>
						</TooltipTrigger>
						<TooltipContent>
							<p>Run Cube</p>
						</TooltipContent>
					</Tooltip>
				</TooltipProvider>

				<TooltipProvider>
					<Tooltip>
						<TooltipTrigger asChild>
							<button
								className={`p-2 rounded-md transition-all duration-200 flex items-center justify-center 
                  ${isConnected ? 'bg-red-200 hover:bg-red-300 border border-red-300 hover:scale-110 active:scale-95 dark:bg-red-800/60 dark:hover:bg-red-700/60 dark:border-red-700 dark:hover:scale-110 dark:active:scale-95' : 'opacity-50 cursor-not-allowed bg-muted'}`}
								disabled={!isConnected}
								onClick={() => sendToCube(code)}
								type="button"
							>
								<Square className="h-6 w-6 text-red-700 dark:text-red-400" />
							</button>
						</TooltipTrigger>
						<TooltipContent>
							<p>Stop Cube</p>
						</TooltipContent>
					</Tooltip>
				</TooltipProvider>

				<TooltipProvider>
					<Tooltip>
						<TooltipTrigger asChild>
							<button
								className={`p-2 rounded-md transition-all duration-200 flex items-center justify-center 
                  ${isConnected ? 'bg-blue-200 hover:bg-blue-300 border border-blue-300 hover:scale-110 active:scale-95 dark:bg-blue-800/60 dark:hover:bg-blue-700/60 dark:border-blue-700 dark:hover:scale-110 dark:active:scale-95' : 'opacity-50 cursor-not-allowed bg-muted'}`}
								disabled={!isConnected}
								onClick={clearScreen}
								type="button"
							>
								<Eraser className="h-6 w-6 text-blue-700 dark:text-blue-400" />
							</button>
						</TooltipTrigger>
						<TooltipContent>
							<p>Reset Cube</p>
						</TooltipContent>
					</Tooltip>
				</TooltipProvider>

				<TooltipProvider>
					<Tooltip>
						<TooltipTrigger asChild>
							<button
								className={`p-2 rounded-md transition-all duration-200 flex items-center justify-center 
                  ${isConnected ? 'bg-yellow-200 hover:bg-yellow-300 border border-yellow-300 hover:scale-110 active:scale-95 dark:bg-yellow-800/60 dark:hover:bg-yellow-700/60 dark:border-yellow-700 dark:hover:scale-110 dark:active:scale-95' : 'opacity-50 cursor-not-allowed bg-muted'}`}
								disabled={!isConnected}
								onClick={() => postToDevice(code)}
								type="button"
							>
								<HardDriveDownload className="h-6 w-6 text-yellow-700 dark:text-yellow-400" />
							</button>
						</TooltipTrigger>
						<TooltipContent>
							<p>Post to Cube</p>
						</TooltipContent>
					</Tooltip>
				</TooltipProvider>
			</div>

			<SerialConnection
				activeTrigger={activeTrigger}
				showStatusIcon={showStatusIcon}
				showStatusText={showStatusText}
			/>
		</div>
	);
};
