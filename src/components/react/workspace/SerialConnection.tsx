import { useCallback, useEffect, useState } from 'react';

import { CircleAlert, CircleCheck, CircleX, HelpCircle, Loader2, Settings } from 'lucide-react';

import { useStore } from '@nanostores/react';

import { useSerialConnectionContext } from '@/providers/SerialConnectionProvider';

import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { Switch } from '@/components/ui/switch';

import { CodeDisplayAdvanced } from '@/components/react/workspace/CodeDisplayAdvanced';

import { useSerialCommands } from '@/hooks/useSerialCommands';
import { ConnectionState } from '@/hooks/useSerialConnection';

import { SerialToolbar } from '@forth-workspace/SerialToolbar';

import { $forthCode } from '@forth-state';

// Newline mode options for SerialConnection
const NEWLINE_MODES = {
	CR: { label: 'CR', value: '\r' },
	CRLF: { label: 'CRLF', value: '\r\n' },
	LF: { label: 'LF', value: '\n' },
} as const;

type NewlineMode = keyof typeof NEWLINE_MODES;

interface SerialConnectionProps {
	activeTrigger?: boolean;
	showStatusIcon?: boolean;
	showStatusText?: boolean;
	className?: string;
}

export function SerialConnection({
	showStatusText = true,
	showStatusIcon = true,
	activeTrigger = true,
	className = '',
}: SerialConnectionProps) {
	const {
		connectionState,
		errorMessage,
		dtrEnabled,
		rtsEnabled,
		connectSerial,
		disconnectSerial,
		updateSignalSettings,
		deviceInfo,
		isWebSerialSupported,
		sendCommand,
		// Enhanced features
		stats,
		parserOptions,
		setParserOptions,
		clearBuffer,
		resetStats,
	} = useSerialConnectionContext();

	// Use our shared serial commands hook
	const {
		startProgram: _baseStartProgram,
		stopProgram: _baseStopProgram,
		clearScreen: _baseClearScreen,
		setAsStartup: _baseSetAsStartup,
		sendToCube: _baseSendToCube,
	} = useSerialCommands();

	const [showSettings, setShowSettings] = useState<boolean>(false);
	const [showAdvancedSettings, setShowAdvancedSettings] = useState<boolean>(false);
	const [localDtr, setLocalDtr] = useState<boolean>(dtrEnabled);
	const [localRts, setLocalRts] = useState<boolean>(rtsEnabled);
	const [showCodeTesting, setShowCodeTesting] = useState<boolean>(false);
	const [syncEnabled, _setSyncEnabled] = useState<boolean>(false);
	const [localCode, setLocalCode] = useState<string>('');

	// Newline mode settings for SerialConnection commands
	const [transmittedNewlineMode, setTransmittedNewlineMode] = useState<NewlineMode>('LF');

	// Blink effect for connected state
	const [blink, setBlink] = useState<boolean>(false);

	// Get current forth code
	const forthCode = useStore($forthCode);

	// Update local settings when props change
	useEffect(() => {
		setLocalDtr(dtrEnabled);
		setLocalRts(rtsEnabled);
	}, [dtrEnabled, rtsEnabled]);

	useEffect(() => {
		let blinkInterval: NodeJS.Timeout;

		if (connectionState === ConnectionState.CONNECTED) {
			blinkInterval = setInterval(() => {
				setBlink((prev) => !prev);
			}, 1000);
		} else {
			setBlink(false);
		}

		return () => {
			if (blinkInterval) clearInterval(blinkInterval);
		};
	}, [connectionState]);

	// Update local code when sync is enabled
	useEffect(() => {
		if (syncEnabled) {
			setLocalCode(forthCode);
		}
	}, [forthCode, syncEnabled]);

	// Apply settings button handler
	const handleApplySettings = async () => {
		await updateSignalSettings(localDtr, localRts);
	};

	// Wrapper function to send commands with proper newline mode
	const sendCommandWithNewline = useCallback(
		async (command: string): Promise<boolean> => {
			const commandToSend = command + NEWLINE_MODES[transmittedNewlineMode].value;
			return await sendCommand(commandToSend);
		},
		[sendCommand, transmittedNewlineMode],
	);

	// Custom command functions that use the proper newline mode
	const startProgram = useCallback(() => {
		if (connectionState === ConnectionState.CONNECTED) {
			sendCommandWithNewline(' main');
		}
	}, [connectionState, sendCommandWithNewline]);

	const stopProgram = useCallback(() => {
		if (connectionState === ConnectionState.CONNECTED) {
			sendCommandWithNewline(' forget marker\r : marker ;\r ' + '\r startup: main');
		}
	}, [connectionState, sendCommandWithNewline]);

	const clearScreen = useCallback(() => {
		if (connectionState === ConnectionState.CONNECTED) {
			sendCommandWithNewline('bye');
		}
	}, [connectionState, sendCommandWithNewline]);

	const setAsStartup = useCallback(() => {
		if (connectionState === ConnectionState.CONNECTED) {
			sendCommandWithNewline('startup: main');
		}
	}, [connectionState, sendCommandWithNewline]);

	const sendToCube = useCallback(
		(code: string) => {
			if (connectionState === ConnectionState.CONNECTED) {
				sendCommandWithNewline(` forget marker\r : marker ;\r cls\r drawrj45\r${code}`);
			}
		},
		[connectionState, sendCommandWithNewline],
	);

	// Get status indicator classes
	const getStatusClasses = () => {
		switch (connectionState) {
			case ConnectionState.CONNECTED:
				return `bg-green-500 ${blink ? 'opacity-50' : 'opacity-100'}`;
			case ConnectionState.CONNECTING:
				return 'bg-yellow-500 animate-pulse';
			case ConnectionState.RECONNECTING:
				return 'bg-orange-500 animate-pulse';
			case ConnectionState.ERROR:
				return 'bg-red-500';
			case ConnectionState.DISCONNECTED:
				return 'bg-gray-400';
			default:
				return 'bg-gray-400';
		}
	};

	// Get status text
	const getStatusText = () => {
		switch (connectionState) {
			case ConnectionState.CONNECTED:
				return 'Connected';
			case ConnectionState.CONNECTING:
				return 'Connecting...';
			case ConnectionState.RECONNECTING:
				return 'Reconnecting...';
			case ConnectionState.ERROR:
				return errorMessage || 'Connection Error';
			case ConnectionState.DISCONNECTED:
				return 'Disconnected';
			default:
				return 'Disconnected';
		}
	};

	// Get status icon
	const getStatusIcon = () => {
		switch (connectionState) {
			case ConnectionState.CONNECTED:
				return <CircleCheck className="h-4 w-4 text-green-500" />;
			case ConnectionState.CONNECTING:
				return <Loader2 className="h-4 w-4 text-yellow-500 animate-spin" />;
			case ConnectionState.RECONNECTING:
				return <Loader2 className="h-4 w-4 text-orange-500 animate-spin" />;
			case ConnectionState.ERROR:
				return <CircleAlert className="h-4 w-4 text-red-500" />;
			case ConnectionState.DISCONNECTED:
				return <CircleX className="h-4 w-4 text-gray-400" />;
			default:
				return <HelpCircle className="h-4 w-4 text-gray-400" />;
		}
	};

	// Format bytes for display
	const formatBytes = (bytes: number) => {
		if (bytes === 0) return '0 B';
		const k = 1024;
		const sizes = ['B', 'KB', 'MB'];
		const i = Math.floor(Math.log(bytes) / Math.log(k));
		return `${parseFloat((bytes / k ** i).toFixed(1))} ${sizes[i]}`;
	};

	// Format uptime for display
	const formatUptime = (ms: number) => {
		const seconds = Math.floor(ms / 1000);
		const minutes = Math.floor(seconds / 60);
		const hours = Math.floor(minutes / 60);

		if (hours > 0) return `${hours}h ${minutes % 60}m`;
		if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
		return `${seconds}s`;
	};

	return (
		<div className={`flex items-center gap-2 ${className}`}>
			<Sheet>
				<SheetTrigger asChild>
					<button
						className="flex items-center gap-2 hover:opacity-80 transition-opacity"
						disabled={!activeTrigger}
						title={getStatusText()}
						type="button"
					>
						<div className={`h-3 w-3 rounded-full transition-all ${getStatusClasses()}`} />
						{showStatusText && <span className="text-xs font-medium">{getStatusText()}</span>}
						{showStatusIcon && getStatusIcon()}
					</button>
				</SheetTrigger>
				<SheetContent>
					<SheetHeader>
						<SheetTitle>Serial Connection</SheetTitle>
						<SheetDescription>
							Connect to your STEM Cube device with advanced features.
						</SheetDescription>
					</SheetHeader>

					<div className="my-6 space-y-4">
						<div className="space-y-4">
							<div className="flex items-center justify-between">
								<h3 className="text-sm font-medium">Connection Status</h3>
								<div className="flex items-center gap-2">
									<div className={`h-3 w-3 rounded-full ${getStatusClasses()}`} />
									<span className="text-sm">{getStatusText()}</span>
								</div>
							</div>

							{!isWebSerialSupported && (
								<div className="rounded-md bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-900 p-3 text-yellow-800 dark:text-yellow-200">
									<div className="text-sm font-medium mb-1">Browser not supported</div>
									<div className="text-xs">
										Web Serial API is only available in Chromium-based browsers like Chrome and
										Edge. Please switch to a supported browser to use this feature.
									</div>
								</div>
							)}

							{/* Enhanced Connection Statistics */}
							{stats && connectionState === ConnectionState.CONNECTED && (
								<div className="rounded-md bg-muted p-3">
									<div className="text-sm font-medium mb-2">Connection Statistics</div>
									<div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
										<div>Received: {formatBytes(stats.bytesReceived)}</div>
										<div>Sent: {formatBytes(stats.bytesSent)}</div>
										<div>Messages ↓: {stats.messagesReceived}</div>
										<div>Messages ↑: {stats.messagesSent}</div>
										<div>Uptime: {formatUptime(stats.uptime)}</div>
										<div className={stats.errors > 0 ? 'text-red-500' : ''}>
											Errors: {stats.errors}
										</div>
									</div>
									{stats.lastActivity && (
										<div className="text-xs text-muted-foreground mt-2">
											Last activity: {stats.lastActivity.toLocaleTimeString()}
										</div>
									)}
								</div>
							)}

							{deviceInfo && connectionState === ConnectionState.CONNECTED && (
								<div className="rounded-md bg-muted p-3">
									<div className="text-sm font-medium mb-1">Device Information</div>
									<div className="text-xs text-muted-foreground">
										<div>Name: {deviceInfo.name}</div>
										{deviceInfo.vendorId && (
											<div>
												Vendor ID: 0x
												{deviceInfo.vendorId.toString(16).padStart(4, '0')}
											</div>
										)}
										{deviceInfo.productId && (
											<div>
												Product ID: 0x
												{deviceInfo.productId.toString(16).padStart(4, '0')}
											</div>
										)}
										<div>Baud Rate: 115200</div>
									</div>
								</div>
							)}

							<div className="grid grid-cols-2 gap-2">
								{connectionState === ConnectionState.DISCONNECTED && (
									<Button
										className="w-full"
										disabled={!isWebSerialSupported}
										onClick={connectSerial}
										variant="default"
									>
										Connect
									</Button>
								)}

								{(connectionState === ConnectionState.CONNECTED ||
									connectionState === ConnectionState.RECONNECTING) && (
									<Button className="w-full" onClick={disconnectSerial} variant="destructive">
										Disconnect
									</Button>
								)}

								{connectionState === ConnectionState.ERROR && (
									<Button
										className="w-full"
										disabled={!isWebSerialSupported}
										onClick={connectSerial}
										variant="outline"
									>
										Retry
									</Button>
								)}

								<Button
									className="w-full"
									onClick={() => setShowSettings(!showSettings)}
									variant="outline"
								>
									<Settings className="h-4 w-4 mr-2" />
									Settings
								</Button>
							</div>
						</div>
						<ScrollArea className="h-[30vh]">
							{showSettings && (
								<div className="space-y-4 py-4 border-t">
									<div className="flex items-center justify-between">
										<h3 className="text-sm font-medium">Connection Settings</h3>
										<Button
											className="h-6 px-2 text-xs"
											onClick={() => setShowAdvancedSettings(!showAdvancedSettings)}
											variant="ghost"
										>
											{showAdvancedSettings ? 'Hide' : 'Parser Settings'}
										</Button>
									</div>

									<div className="space-y-3">
										{/* Signal settings */}
										<div className="space-y-2">
											<div className="flex items-center gap-2">
												<input
													checked={localDtr}
													className="rounded"
													id="dtr-enabled"
													onChange={(e) => setLocalDtr(e.target.checked)}
													type="checkbox"
												/>
												<label className="text-sm" htmlFor="dtr-enabled">
													DTR (Data Terminal Ready)
												</label>
											</div>

											<div className="flex items-center gap-2">
												<input
													checked={localRts}
													className="rounded"
													id="rts-enabled"
													onChange={(e) => setLocalRts(e.target.checked)}
													type="checkbox"
												/>
												<label className="text-sm" htmlFor="rts-enabled">
													RTS (Request To Send)
												</label>
											</div>
										</div>

										{/* Advanced parser settings */}
										{showAdvancedSettings && parserOptions && setParserOptions && (
											<div className="space-y-2 pt-2 border-t">
												<div className="text-sm font-medium">Parser Settings</div>
												<div className="space-y-2">
													<div>
														<label className="text-xs text-muted-foreground" htmlFor="buffer-size">
															Buffer Size (bytes)
														</label>
														<input
															className="w-full mt-1 px-2 py-1 text-xs border rounded"
															max="65536"
															min="1024"
															onChange={(e) => {
																setParserOptions({
																	...parserOptions,
																	maxBufferSize: parseInt(e.target.value) || 8192,
																});
															}}
															type="number"
															value={parserOptions.maxBufferSize || 8192}
														/>
													</div>
													<div>
														<label className="text-xs text-muted-foreground" htmlFor="tx-newline">
															Transmitted Newline Mode
														</label>
														<select
															className="w-full mt-1 px-2 py-1 text-xs border rounded"
															onChange={(e) => {
																setTransmittedNewlineMode(e.target.value as NewlineMode);
															}}
															value={transmittedNewlineMode}
														>
															{Object.entries(NEWLINE_MODES).map(([key, mode]) => (
																<option key={key} value={key}>
																	{mode.label} (
																	{mode.value.replace(/\r/g, '\\r').replace(/\n/g, '\\n')})
																</option>
															))}
														</select>
													</div>
												</div>
											</div>
										)}
									</div>

									<div className="flex gap-2">
										<Button
											className="flex-1"
											onClick={handleApplySettings}
											size="sm"
											variant="outline"
										>
											Apply Settings
										</Button>
										{clearBuffer && (
											<Button className="flex-1" onClick={clearBuffer} size="sm" variant="outline">
												Clear Buffer
											</Button>
										)}
										{resetStats && (
											<Button className="flex-1" onClick={resetStats} size="sm" variant="outline">
												Reset Stats
											</Button>
										)}
									</div>
								</div>
							)}

							<div className="space-y-4 py-4 border-t">
								<h3 className="text-sm font-medium">Quick Commands</h3>

								<div className="grid grid-cols-2 gap-2">
									<Button
										className="w-full"
										disabled={connectionState !== ConnectionState.CONNECTED}
										onClick={startProgram}
										size="sm"
										variant="outline"
									>
										Start Device
									</Button>

									<Button
										className="w-full"
										disabled={connectionState !== ConnectionState.CONNECTED}
										onClick={clearScreen}
										size="sm"
										variant="outline"
									>
										Clear Screen
									</Button>

									<Button
										className="w-full"
										disabled={connectionState !== ConnectionState.CONNECTED}
										onClick={() => sendToCube(localCode)}
										size="sm"
										variant="outline"
									>
										Send to Cube
									</Button>

									<Button
										className="w-full"
										disabled={connectionState !== ConnectionState.CONNECTED}
										onClick={stopProgram}
										size="sm"
										variant="outline"
									>
										Stop Program
									</Button>

									<Button
										className="w-full"
										disabled={connectionState !== ConnectionState.CONNECTED}
										onClick={setAsStartup}
										size="sm"
										variant="outline"
									>
										Set as Startup
									</Button>
								</div>
							</div>

							<div className="space-y-4 pt-4 border-t">
								<div className="flex items-center justify-between">
									<h3 className="text-sm font-medium">Code Testing</h3>
									<div className="flex items-center space-x-2">
										<Switch
											checked={showCodeTesting}
											id="code-testing"
											onCheckedChange={setShowCodeTesting}
										/>
										<Label htmlFor="code-testing">Enable Code Testing</Label>
									</div>
								</div>
								{showCodeTesting && (
									<div className="space-y-2">
										<SerialToolbar
											activeTrigger={false}
											code={localCode}
											showStatusIcon={false}
											showStatusText={false}
										/>
										<div className="rounded-md border p-2">
											<CodeDisplayAdvanced
												code={localCode}
												editable={true}
												onCodeChange={(newCode) => {
													setLocalCode(newCode);
												}}
												onFetchCode={() => {
													setLocalCode(forthCode);
												}}
												title="Forth Code"
											/>
										</div>
									</div>
								)}
							</div>
						</ScrollArea>
					</div>

					<SheetFooter>
						<SheetClose asChild>
							<Button variant="outline">Close</Button>
						</SheetClose>
					</SheetFooter>
				</SheetContent>
			</Sheet>
		</div>
	);
}
