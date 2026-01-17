import React, { useCallback, useEffect, useRef, useState } from 'react';

import { FitAddon } from '@xterm/addon-fit';
import { SearchAddon } from '@xterm/addon-search';
import { Unicode11Addon } from '@xterm/addon-unicode11';
import { WebLinksAddon } from '@xterm/addon-web-links';
import { WebglAddon } from '@xterm/addon-webgl';
import { type IDisposable, Terminal } from '@xterm/xterm';
import '@xterm/xterm/css/xterm.css';

import {
	ArrowDown,
	ArrowUp,
	Copy,
	Eraser,
	HardDriveDownload,
	Play,
	Search,
	SendHorizontal,
	SmartphoneNfc,
	Square,
	Wifi,
	WifiOff,
	X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// Type definitions
type NullableDisposable = IDisposable | null;

interface XtermTerminalProps {
	code?: string;
	showStatusText?: boolean;
	showStatusIcon?: boolean;
	activeTrigger?: boolean;
	onResize?: () => void;
}

export interface XtermTerminalRef {
	fit: () => void;
}

export const XtermTerminal = React.forwardRef<XtermTerminalRef, XtermTerminalProps>(
	({ code = '', activeTrigger = true, onResize }, ref) => {
		const terminalRef = useRef<HTMLDivElement>(null);
		const terminalInstanceRef = useRef<Terminal | null>(null);
		const fitAddonRef = useRef<FitAddon | null>(null);
		const searchAddonRef = useRef<SearchAddon | null>(null);
		const commandHistoryRef = useRef<string[]>([]);
		const commandHistoryIndexRef = useRef<number>(-1);

		// State variables
		const [isConnected, setIsConnected] = useState(false);
		const [isConnecting, setIsConnecting] = useState(false);
		const [port, setPort] = useState<SerialPort | null>(null);
		const [reader, setReader] = useState<ReadableStreamDefaultReader<string> | null>(null);
		const [writer, setWriter] = useState<WritableStreamDefaultWriter<string> | null>(null);
		const [termDataListener, setTermDataListener] = useState<NullableDisposable>(null);
		const [isReadLoopActive, setIsReadLoopActive] = useState(false);
		const readLoopControllerRef = useRef<AbortController | null>(null);
		const [isSearchVisible, setIsSearchVisible] = useState(false);
		const [searchQuery, setSearchQuery] = useState('');
		const searchInputRef = useRef<HTMLInputElement>(null);

		// Expose fit function to parent component
		React.useImperativeHandle(
			ref,
			() => ({
				fit: () => {
					if (fitAddonRef.current) {
						fitAddonRef.current.fit();
					}
				},
			}),
			[],
		);

		// Debounce function for resize handling
		const debounce = useCallback((func: () => void, timeout = 50) => {
			let timer: ReturnType<typeof setTimeout>;
			return () => {
				clearTimeout(timer);
				timer = setTimeout(() => {
					func();
				}, timeout);
			};
		}, []);

		// Fit function that can be called externally
		const fitTerminal = useCallback(() => {
			if (fitAddonRef.current) {
				fitAddonRef.current.fit();
			}
		}, []);

		// Call onResize prop when terminal needs to resize
		useEffect(() => {
			if (onResize) {
				onResize();
			}
		}, [onResize]);

		// Handle copy to clipboard
		const handleCopy = useCallback(() => {
			if (terminalInstanceRef.current) {
				const selection = terminalInstanceRef.current.getSelection();
				if (selection) {
					navigator.clipboard.writeText(selection);
				}
			}
		}, []);

		// Enhanced search functionality
		const handleSearch = useCallback(() => {
			setIsSearchVisible(!isSearchVisible);
			if (!isSearchVisible && searchInputRef.current) {
				setTimeout(() => {
					searchInputRef.current?.focus();
				}, 0);
			}
		}, [isSearchVisible]);

		const performSearch = useCallback(
			(direction: 'next' | 'previous' = 'next') => {
				if (!searchAddonRef.current || !searchQuery) return;

				if (direction === 'next') {
					searchAddonRef.current.findNext(searchQuery);
				} else {
					searchAddonRef.current.findPrevious(searchQuery);
				}
			},
			[searchQuery],
		);

		// Handle search keyboard shortcuts
		useEffect(() => {
			const handleKeyDown = (e: KeyboardEvent) => {
				// Ctrl/Cmd + F to open search
				if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
					e.preventDefault();
					handleSearch();
				}

				// When search is visible
				if (isSearchVisible) {
					if (e.key === 'Enter') {
						e.preventDefault();
						performSearch(e.shiftKey ? 'previous' : 'next');
					} else if (e.key === 'Escape') {
						e.preventDefault();
						setIsSearchVisible(false);
					}
				}
			};

			window.addEventListener('keydown', handleKeyDown);
			return () => window.removeEventListener('keydown', handleKeyDown);
		}, [handleSearch, isSearchVisible, performSearch]);

		// Handle command history
		const handleCommandHistory = useCallback((e: KeyboardEvent) => {
			if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
				e.preventDefault();
				const history = commandHistoryRef.current;
				if (history.length === 0) return;

				if (e.key === 'ArrowUp') {
					commandHistoryIndexRef.current = Math.min(
						commandHistoryIndexRef.current + 1,
						history.length - 1,
					);
				} else {
					commandHistoryIndexRef.current = Math.max(commandHistoryIndexRef.current - 1, -1);
				}

				if (commandHistoryIndexRef.current >= 0 && terminalInstanceRef.current) {
					//const command = history[history.length - 1 - commandHistoryIndexRef.current];
					//terminalInstanceRef.current.write(`\x1b[2K\r> ${command}`);
				}
			}
		}, []);

		// Initialize terminal
		useEffect(() => {
			if (!terminalRef.current) return;

			const fitAddon = new FitAddon();
			const webglAddon = new WebglAddon();
			const searchAddon = new SearchAddon();
			const unicode11Addon = new Unicode11Addon();
			const webLinksAddon = new WebLinksAddon();

			const term = new Terminal({
				allowProposedApi: true,
				convertEol: true,
				cursorBlink: true,
				fontFamily: 'monospace',
				fontSize: 12,
				scrollback: 5000,
				theme: {
					background: '#000000',
					cursor: '#ffffff',
					foreground: '#ffffff',
				}, // Enable proposed API
			});

			term.loadAddon(fitAddon);
			term.loadAddon(webLinksAddon);
			term.loadAddon(searchAddon);

			// Load Unicode11 addon with error handling
			try {
				term.loadAddon(unicode11Addon);
			} catch (e) {
				console.warn('Unicode11 addon could not be loaded:', e);
			}

			try {
				term.loadAddon(webglAddon);
			} catch (e) {
				console.warn('WebGL addon could not be loaded:', e);
			}

			term.open(terminalRef.current);

			// Use setTimeout to ensure the container is properly sized
			setTimeout(() => {
				fitAddon.fit();
			}, 100);

			term.focus();

			terminalInstanceRef.current = term;
			fitAddonRef.current = fitAddon;
			searchAddonRef.current = searchAddon;

			// Add command history support
			term.attachCustomKeyEventHandler((e: KeyboardEvent) => {
				if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
					handleCommandHistory(e);
					return false;
				}
				return true;
			});

			// Resize handler
			const resizeHandler = debounce(() => {
				fitTerminal();
			}, 50);

			window.addEventListener('resize', resizeHandler);

			// Also fit when the component mounts
			const observer = new ResizeObserver(() => {
				fitTerminal();
			});

			if (terminalRef.current) {
				observer.observe(terminalRef.current);
			}

			return () => {
				window.removeEventListener('resize', resizeHandler);
				observer.disconnect();
				try {
					webglAddon.dispose();
					searchAddon.dispose();
					unicode11Addon.dispose();
				} catch (e) {
					console.warn('Error disposing addons:', e);
				}
				term.dispose();
			};
		}, [debounce, fitTerminal, handleCommandHistory]);

		// Enhanced sendCommand with history
		const sendCommand = useCallback(
			(command: string) => {
				if (writer && isConnected) {
					writer.write(`${command}\r`);
					if (terminalInstanceRef.current) {
						terminalInstanceRef.current.writeln(`> ${command}`);
						// Add command to history
						commandHistoryRef.current = [...commandHistoryRef.current, command].slice(-50); // Keep last 50 commands
						commandHistoryIndexRef.current = -1;
					}
				}
			},
			[writer, isConnected],
		);

		// Serial command functions
		const startProgram = useCallback(() => {
			if (isConnected) {
				sendCommand(' main');
			}
		}, [isConnected, sendCommand]);

		const stopProgram = useCallback(() => {
			if (isConnected) {
				sendCommand('');
			}
		}, [isConnected, sendCommand]);

		const clearScreen = useCallback(() => {
			if (isConnected) {
				sendCommand('bye');
			}
		}, [isConnected, sendCommand]);

		const postToDevice = useCallback(
			(code: string) => {
				if (isConnected) {
					sendCommand(
						` mountsd forget marker\r : marker ;\r cls\r drawrj45\r ${code} : run initstemstacks main ;\n startup: run\n`,
					);
				}
			},
			[isConnected, sendCommand],
		);

		const postToRFID = useCallback(
			(code: string) => {
				if (isConnected) {
					const rfidcode = `${code.replace(/\r|\n/g, ' ')} main `;

					sendCommand(` r| ${rfidcode}| rfidreadid drop write-string-to-card \r`);
				}
			},
			[isConnected, sendCommand],
		);

		const sendToCube = useCallback(
			(code: string) => {
				if (isConnected) {
					sendCommand(` forget marker\r : marker ;\r cls\r drawrj45\r${code} `);
					// console.log('Sent to Cube:', code);
				}
			},
			[isConnected, sendCommand],
		);

		// Read loop function with abort controller support
		const readLoop = useCallback(
			async (abortController: AbortController) => {
				try {
					setIsReadLoopActive(true);
					while (port?.readable && reader && !abortController.signal.aborted) {
						const { value, done } = await reader.read();
						if (done || abortController.signal.aborted) break;
						if (value && terminalInstanceRef.current) {
							terminalInstanceRef.current.write(value);
						}
					}
				} catch (error) {
					if (
						error instanceof Error &&
						error.name !== 'NetworkError' &&
						!abortController.signal.aborted
					) {
						console.error(error);
						if (terminalInstanceRef.current) {
							terminalInstanceRef.current.writeln(`\r\n[ERROR] Read loop failed: ${error.message}`);
						}
					}
				} finally {
					setIsReadLoopActive(false);
					if (!abortController.signal.aborted) {
						reader?.releaseLock();
					}
				}
			},
			[port, reader],
		);

		// Disconnect function
		const disconnect = useCallback(async () => {
			setIsConnected(false);
			setIsConnecting(false);

			// Abort the read loop
			if (readLoopControllerRef.current) {
				readLoopControllerRef.current.abort();
				readLoopControllerRef.current = null;
			}

			if (termDataListener) {
				termDataListener.dispose();
				setTermDataListener(null);
			}

			if (terminalInstanceRef.current) {
				terminalInstanceRef.current.writeln('\r\n[SYSTEM] Port released.');
			}

			// Wait for read loop to finish before closing port
			let attempts = 0;
			while (isReadLoopActive && attempts < 10) {
				await new Promise((resolve) => setTimeout(resolve, 50));
				attempts++;
			}

			// Best-effort attempt to close the port
			port?.close().catch(() => {});
			setPort(null);
			setReader(null);
			setWriter(null);

			// Reload the page after a very short delay
			setTimeout(() => {
				location.reload();
			}, 500); // 0.5-second delay
		}, [termDataListener, port, isReadLoopActive]);

		const MY_VENDOR_ID = 0x303a;
		// Connect function
		const connect = useCallback(async () => {
			if (!('serial' in navigator)) {
				if (terminalInstanceRef.current) {
					terminalInstanceRef.current.writeln(
						'[ERROR] Web Serial API not supported in this browser.',
					);
				}
				return;
			}

			setIsConnecting(true);
			try {
				const filters = [
					{ usbVendorId: MY_VENDOR_ID },
					// You can add more filters to allow other devices, for example:
					// { usbVendorId: 0x1A86 }, // Another common USB-to-Serial converter
				];

				// Pass the filters object to the requestPort() method.
				const serialPort = await navigator.serial.requestPort({ filters });
				await serialPort.open({ baudRate: 115200 });

				if (terminalInstanceRef.current) {
					terminalInstanceRef.current.writeln('[SYSTEM] Serial port connected.');
					terminalInstanceRef.current.focus();
				}

				setPort(serialPort);
				setIsConnected(true);

				const textEncoder = new TextEncoderStream();
				if (serialPort.writable) {
					textEncoder.readable.pipeTo(serialPort.writable);
				} else {
					console.error('Serial port writable is not available');
				}
				const newWriter = textEncoder.writable.getWriter();
				setWriter(newWriter);

				const textDecoder = new TextDecoderStream();
				if (serialPort.readable) {
					serialPort.readable.pipeTo(textDecoder.writable as any);
				} else {
					console.error('Serial port readable is not available');
				}
				const newReader = textDecoder.readable.getReader();
				setReader(newReader);

				// Set up terminal data listener
				if (terminalInstanceRef.current) {
					const listener = terminalInstanceRef.current.onData((data: string) => {
						if (newWriter) {
							newWriter.write(data);
						}
					});
					setTermDataListener(listener);
				}
			} catch (error) {
				if (error instanceof Error && terminalInstanceRef.current) {
					terminalInstanceRef.current.writeln(`[ERROR] ${error.message}`);
				}
				if (port) {
					await disconnect();
				}
			} finally {
				setIsConnecting(false);
			}
		}, [port, disconnect]);

		// Handle connect/disconnect button click
		const handleConnectionToggle = useCallback(async () => {
			if (port) {
				await disconnect();
			} else {
				await connect();
			}
		}, [port, connect, disconnect]);

		// Effect to start reading when reader and port are available
		useEffect(() => {
			if (reader && port?.readable) {
				// Start reading from the port with abort controller
				readLoopControllerRef.current = new AbortController();
				readLoop(readLoopControllerRef.current);
			}
		}, [reader, port, readLoop]);

		// // Fit terminal when connection state changes
		// useEffect(() => {
		// 	// Small delay to ensure UI has updated
		// 	setTimeout(() => {
		// 		fitTerminal();
		// 	}, 100);
		// }, [isConnected, isConnecting, fitTerminal]);

		return (
			<div className="flex flex-col h-full relative">
				{/* Serial Toolbar */}
				<div className="flex items-center justify-between px-3 py-2 border-b rounded-t-2xl bg-muted/50">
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
										onClick={stopProgram}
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

						<TooltipProvider>
							<Tooltip>
								<TooltipTrigger asChild>
									<button
										className={`p-2 rounded-md transition-all duration-200 flex items-center justify-center 
									${isConnected ? 'bg-yellow-200 hover:bg-yellow-300 border border-yellow-300 hover:scale-110 active:scale-95 dark:bg-yellow-800/60 dark:hover:bg-yellow-700/60 dark:border-yellow-700 dark:hover:scale-110 dark:active:scale-95' : 'opacity-50 cursor-not-allowed bg-muted'}`}
										disabled={!isConnected}
										onClick={() => postToRFID(code)}
										type="button"
									>
										<SmartphoneNfc className="h-6 w-6 text-yellow-700 dark:text-yellow-400" />
									</button>
								</TooltipTrigger>
								<TooltipContent>
									<p>Post to RFID</p>
								</TooltipContent>
							</Tooltip>
						</TooltipProvider>

						<TooltipProvider>
							<Tooltip>
								<TooltipTrigger asChild>
									<Button className="h-9 w-9" onClick={handleCopy} size="icon" variant="ghost">
										<Copy className="h-5 w-5" />
									</Button>
								</TooltipTrigger>
								<TooltipContent>
									<p>Copy Selection</p>
								</TooltipContent>
							</Tooltip>
						</TooltipProvider>

						{/* Search Button */}
						<TooltipProvider>
							<Tooltip>
								<TooltipTrigger asChild>
									<Button
										className={`h-9 w-9 ${isSearchVisible ? 'bg-muted' : ''}`}
										onClick={handleSearch}
										size="icon"
										variant="ghost"
									>
										<Search className="h-5 w-5" />
									</Button>
								</TooltipTrigger>
								<TooltipContent>
									<p>Search (Ctrl+F)</p>
								</TooltipContent>
							</Tooltip>
						</TooltipProvider>
					</div>

					{/* Connection Status and Button */}
					<div className="flex items-center space-x-2">
						{/* {showStatusIcon && (
						<div className="flex items-center space-x-2">
							{isConnecting ? (
								<div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" />
							) : isConnected ? (
								<div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
							) : (
								<div className="w-3 h-3 bg-gray-400 rounded-full" />
							)}
						</div>
					)} */}

						{/* {showStatusText && (
						<span className="text-sm text-muted-foreground">
							{isConnecting ? 'Connecting...' : isConnected ? 'Connected' : 'Disconnected'}
						</span>
					)} */}

						{activeTrigger && (
							<TooltipProvider>
								<Tooltip>
									<TooltipTrigger asChild>
										<button
											className={`p-2 rounded-md transition-all duration-200 flex items-center justify-center 
										${
											isConnected
												? 'bg-red-200 hover:bg-red-300 border border-red-300 hover:scale-110 active:scale-95 dark:bg-red-800/60 dark:hover:bg-red-700/60 dark:border-red-700'
												: 'bg-green-200 hover:bg-green-300 border border-green-300 hover:scale-110 active:scale-95 dark:bg-green-800/60 dark:hover:bg-green-700/60 dark:border-green-700'
										} ${isConnecting ? 'opacity-50 cursor-not-allowed' : ''}`}
											disabled={isConnecting}
											onClick={handleConnectionToggle}
											type="button"
										>
											{isConnecting ? (
												<div className="animate-spin rounded-full h-6 w-6 border-2 border-current border-t-transparent" />
											) : isConnected ? (
												<WifiOff className="h-6 w-6 text-red-700 dark:text-red-400" />
											) : (
												<Wifi className="h-6 w-6 text-green-700 dark:text-green-400" />
											)}
										</button>
									</TooltipTrigger>
									<TooltipContent>
										<p>{isConnected ? 'Disconnect' : 'Connect to StemCube'}</p>
									</TooltipContent>
								</Tooltip>
							</TooltipProvider>
						)}
					</div>
				</div>

				{/* Floating Search UI */}
				{isSearchVisible && (
					<div
						className="absolute top-14 left-3 z-50 flex items-center space-x-1 bg-popover border shadow-md p-2 rounded-md"
						onKeyDown={(e) => {
							if (e.key === 'Escape') {
								e.preventDefault();
								setIsSearchVisible(false);
								setSearchQuery('');
								terminalInstanceRef.current?.focus();
							}
						}}
						role="search"
					>
						<Input
							autoFocus
							className="h-8 w-32"
							onChange={(e) => {
								setSearchQuery(e.target.value);
								if (e.target.value) {
									performSearch('next');
								}
							}}
							onKeyDown={(e) => {
								if (e.key === 'Enter') {
									e.preventDefault();
									performSearch(e.shiftKey ? 'previous' : 'next');
								}
							}}
							placeholder="Search..."
							ref={searchInputRef}
							type="text"
							value={searchQuery}
						/>
						<Button
							className="h-8 w-8"
							onClick={() => performSearch('previous')}
							size="icon"
							title="Previous (Shift+Enter)"
							variant="ghost"
						>
							<ArrowUp className="h-4 w-4" />
						</Button>
						<Button
							className="h-8 w-8"
							onClick={() => performSearch('next')}
							size="icon"
							title="Next (Enter)"
							variant="ghost"
						>
							<ArrowDown className="h-4 w-4" />
						</Button>
						<Button
							className="h-8 w-8"
							onClick={() => {
								setSearchQuery('');
								setIsSearchVisible(false);
								terminalInstanceRef.current?.focus();
							}}
							size="icon"
							title="Close (Esc)"
							variant="ghost"
						>
							<X className="h-4 w-4" />
						</Button>
					</div>
				)}

				{/* Terminal Container */}
				<div className="flex-1 bg-black overflow-hidden" ref={terminalRef} />
			</div>
		);
	},
);

XtermTerminal.displayName = 'XtermTerminal';
