import { useCallback, useEffect, useRef, useState } from 'react';

import { toast } from 'sonner';

// Enhanced connection states
export enum ConnectionState {
	DISCONNECTED = 'disconnected',
	CONNECTING = 'connecting',
	CONNECTED = 'connected',
	RECONNECTING = 'reconnecting',
	ERROR = 'error',
}

// Enhanced device info
export interface DeviceInfo {
	vendorId?: number;
	productId?: number;
	name?: string;
	path?: string;
	manufacturer?: string;
}

// Connection statistics
export interface ConnectionStats {
	bytesReceived: number;
	bytesSent: number;
	messagesReceived: number;
	messagesSent: number;
	errors: number;
	connectTime: Date | null;
	lastActivity: Date | null;
	uptime: number;
}

// Message types for better organization
export interface SerialMessage {
	id: string;
	type: 'command' | 'response' | 'error' | 'info';
	content: string;
	timestamp: Date;
	raw?: string;
}

// Data parsing options
export interface ParserOptions {
	delimiter?: string | string[];
	encoding?: 'utf8' | 'ascii' | 'latin1';
	includeDelimiter?: boolean;
	maxBufferSize?: number;
}

export function useSerialConnection() {
	const [connectionState, setConnectionState] = useState<ConnectionState>(
		ConnectionState.DISCONNECTED,
	);
	const [errorMessage, setErrorMessage] = useState<string>('');
	const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null);
	const [isWebSerialSupported, setIsWebSerialSupported] = useState<boolean>(false);

	// Enhanced states
	const [stats, setStats] = useState<ConnectionStats>({
		bytesReceived: 0,
		bytesSent: 0,
		connectTime: null,
		errors: 0,
		lastActivity: null,
		messagesReceived: 0,
		messagesSent: 0,
		uptime: 0,
	});

	const [parserOptions, setParserOptions] = useState<ParserOptions>({
		delimiter: ['\r\n', '\n', '\r'],
		encoding: 'utf8',
		includeDelimiter: true,
		maxBufferSize: 8192,
	});

	const [dtrEnabled, setDtrEnabled] = useState<boolean>(() => {
		if (typeof localStorage !== 'undefined') {
			return localStorage.dtrOn === 'true';
		}
		return false;
	});
	const [rtsEnabled, setRtsEnabled] = useState<boolean>(() => {
		if (typeof localStorage !== 'undefined') {
			return localStorage.rtsOn === 'true';
		}
		return false;
	});

	// Check if Web Serial API is supported
	useEffect(() => {
		setIsWebSerialSupported('serial' in navigator);
	}, []);

	// References to serial port objects
	const portRef = useRef<SerialPort | null>(null);
	const writerRef = useRef<WritableStreamDefaultWriter | null>(null);
	const readerRef = useRef<ReadableStreamDefaultReader | null>(null);
	const readableStreamClosedRef = useRef<Promise<void> | null>(null);
	const writableStreamClosedRef = useRef<Promise<void> | null>(null);

	// Enhanced refs
	const dataBufferRef = useRef<string>('');
	const commandQueueRef = useRef<
		Array<{
			command: string;
			resolve: (success: boolean) => void;
			reject: (error: Error) => void;
			timestamp: number;
		}>
	>([]);
	const processingCommandRef = useRef<boolean>(false);

	// Enhanced data parser
	const parseIncomingData = useCallback(
		(chunk: string): string[] => {
			dataBufferRef.current += chunk;

			// Prevent buffer overflow
			if (dataBufferRef.current.length > (parserOptions.maxBufferSize || 8192)) {
				console.warn('Serial buffer overflow, clearing buffer');
				dataBufferRef.current = dataBufferRef.current.slice(-1024); // Keep last 1KB
			}

			const delimiters = Array.isArray(parserOptions.delimiter)
				? parserOptions.delimiter
				: [parserOptions.delimiter || '\r\n'];

			const messages: string[] = [];
			let buffer = dataBufferRef.current;

			// Process each delimiter
			for (const delimiter of delimiters) {
				const parts = buffer.split(delimiter);
				if (parts.length > 1) {
					// We have complete messages
					for (let i = 0; i < parts.length - 1; i++) {
						if (parts[i].trim()) {
							messages.push(parserOptions.includeDelimiter ? parts[i] + delimiter : parts[i]);
						}
					}
					buffer = parts[parts.length - 1]; // Keep the incomplete part
					break; // Use first matching delimiter
				}
			}
			if (buffer && !messages.length) {
				messages.push(buffer);
				buffer = '';
			}
			dataBufferRef.current = buffer;
			return messages;
		},
		[parserOptions],
	);

	// Get device information based on vendor and product IDs
	const getDeviceName = useCallback((vendorId?: number, productId?: number): string => {
		if (!vendorId || !productId) return 'Unknown Device';

		// Known STEM devices or other common devices
		// These can be extended with more devices as needed
		const knownDevices: Record<string, { name: string; manufacturer: string }> = {
			// Format: 'vendorId:productId': 'Device Name'
			'1027:24592': { manufacturer: 'Silicon Labs', name: 'CP2102 USB to UART Bridge' },
			'1027:24597': { manufacturer: 'STEM Education', name: 'STEM Cube' },
			'4292:60000': { manufacturer: 'Espressif', name: 'ESP32 Development Board' },
			'6790:21795': { manufacturer: 'WCH', name: 'CH340 Serial Converter' },
			'6790:29987': { manufacturer: 'STEM Education', name: 'STEM Cube Pro' },
			'9025:67': { manufacturer: 'Arduino', name: 'Arduino Uno' },
			'9025:32840': { manufacturer: 'Arduino', name: 'Arduino Mega' },
		};

		const deviceKey = `${vendorId}:${productId}`;
		const device = knownDevices[deviceKey];
		return device ? device.name : `Device (${deviceKey})`;
	}, []);

	// Enhanced data listening with proper parsing
	const listenToPort = useCallback(async () => {
		if (!readerRef.current) return;

		try {
			while (true) {
				const { value, done } = await readerRef.current.read();
				if (done) {
					break;
				}
				const chunk = value as string;

				// Update stats
				setStats((prev) => ({
					...prev,
					bytesReceived: prev.bytesReceived + chunk.length,
					lastActivity: new Date(),
				}));

				// Parse incoming data
				const messages = parseIncomingData(chunk);

				// Emit each complete message
				messages.forEach((message) => {
					const serialMessage: SerialMessage = {
						content: message.trim(),
						id: crypto.randomUUID(),
						raw: message,
						timestamp: new Date(),
						type: 'response',
					};

					// Dispatch enhanced event
					const event = new CustomEvent('serialMessage', { detail: serialMessage });
					window.dispatchEvent(event);

					// Also dispatch old event for backward compatibility
					const oldEvent = new CustomEvent('serialData', { detail: message.trim() });
					window.dispatchEvent(oldEvent);

					// Update message stats
					setStats((prev) => ({
						...prev,
						messagesReceived: prev.messagesReceived + 1,
					}));
				});
			}
		} catch (error: any) {
			console.error('Error reading from serial port:', error);
			setConnectionState(ConnectionState.ERROR);
			setErrorMessage('Error reading from device');
			setStats((prev) => ({ ...prev, errors: prev.errors + 1 }));
		} finally {
			// If the reader is closed unexpectedly, set state to disconnected
			setConnectionState((prevState) => {
				if (prevState !== ConnectionState.DISCONNECTED) {
					return ConnectionState.DISCONNECTED;
				}
				return prevState;
			});
		}
	}, [parseIncomingData]);

	// Connect to serial port
	const connectSerial = useCallback(async () => {
		if (!isWebSerialSupported) {
			setConnectionState(ConnectionState.ERROR);
			setErrorMessage('Web Serial API not supported in this browser');
			toast.error('Web Serial API not supported in this browser. Try Chrome or Edge.');
			return;
		}

		try {
			setConnectionState(ConnectionState.CONNECTING);

			// Prompt user to select a serial port
			portRef.current = await navigator.serial?.requestPort();
			await portRef.current.open({ baudRate: 115200 });

			// Get device information
			const info = portRef.current.getInfo();
			const deviceName = getDeviceName(info.usbVendorId, info.usbProductId);

			setDeviceInfo({
				name: deviceName,
				path: 'Web Serial Device',
				productId: info.usbProductId,
				vendorId: info.usbVendorId,
			});

			// Apply signal settings if stored in localStorage
			if (dtrEnabled || rtsEnabled) {
				await portRef.current.setSignals({
					dataTerminalReady: dtrEnabled,
					requestToSend: rtsEnabled,
				});
			}

			// Set up text encoder for writing to port
			const textEncoder = new TextEncoderStream();
			if (portRef.current.writable) {
				writableStreamClosedRef.current = textEncoder.readable.pipeTo(portRef.current.writable);
			}
			writerRef.current = textEncoder.writable.getWriter();

			// Set up text decoder for reading from port
			const textDecoder = new TextDecoderStream();
			if (portRef.current.readable) {
				readableStreamClosedRef.current = portRef.current.readable.pipeTo(textDecoder.writable);
			}
			readerRef.current = textDecoder.readable.getReader();

			// Reset buffer and stats
			dataBufferRef.current = '';
			setStats({
				bytesReceived: 0,
				bytesSent: 0,
				connectTime: new Date(),
				errors: 0,
				lastActivity: new Date(),
				messagesReceived: 0,
				messagesSent: 0,
				uptime: 0,
			});

			// Start listening for data
			listenToPort();

			setConnectionState(ConnectionState.CONNECTED);
			toast.success(`Connected to ${deviceName}`);
		} catch (error: any) {
			setConnectionState(ConnectionState.ERROR);
			setErrorMessage(error.message || 'Serial connection failed');
			setDeviceInfo(null);
			console.error('Serial connection error:', error);
			toast.error(`Serial connection failed: ${error.message || 'Unknown error'}`);
			setStats((prev) => ({ ...prev, errors: prev.errors + 1 }));
		}
	}, [dtrEnabled, rtsEnabled, getDeviceName, isWebSerialSupported, listenToPort]);

	// Check for previously connected devices
	const checkForExistingDevices = useCallback(async () => {
		if (isWebSerialSupported) {
			try {
				const ports = await navigator.serial?.getPorts();
				if (ports.length > 0) {
					// There are previously connected devices
					// Could potentially auto-connect to the first one
					return true;
				}
			} catch (error) {
				console.error('Error checking for existing devices:', error);
			}
		}
		return false;
	}, [isWebSerialSupported]);

	// Initialize and check for existing devices
	useEffect(() => {
		if (isWebSerialSupported) {
			checkForExistingDevices();
		}
	}, [checkForExistingDevices, isWebSerialSupported]);

	// Disconnect from serial port
	const disconnectSerial = useCallback(async () => {
		try {
			if (readerRef.current) {
				await readerRef.current.cancel();
				await readableStreamClosedRef.current?.catch(() => {});
				readerRef.current = null;
			}

			if (writerRef.current) {
				await writerRef.current.close();
				await writableStreamClosedRef.current;
				writerRef.current = null;
			}

			if (portRef.current) {
				await portRef.current.close();
				portRef.current = null;
			}

			// Reset buffer
			dataBufferRef.current = '';

			setConnectionState(ConnectionState.DISCONNECTED);
			toast.info('Serial connection closed');
		} catch (error: any) {
			console.error('Error disconnecting:', error);
			toast.error(`Error disconnecting: ${error.message || 'Unknown error'}`);
		}
	}, []);

	// Command queue processor
	const processCommandQueue = useCallback(async () => {
		if (processingCommandRef.current || commandQueueRef.current.length === 0) {
			return;
		}

		processingCommandRef.current = true;

		while (commandQueueRef.current.length > 0) {
			const commandItem = commandQueueRef.current.shift();
			if (!commandItem) continue;
			const { command, resolve, reject } = commandItem;

			try {
				if (!writerRef.current) {
					reject(new Error('Writer not available'));
					continue;
				}

				// Send command as-is - caller is responsible for newline handling
				await writerRef.current.write(command);

				// Update stats
				setStats((prev) => ({
					...prev,
					bytesSent: prev.bytesSent + command.length,
					lastActivity: new Date(),
					messagesSent: prev.messagesSent + 1,
				}));

				// Extract the actual command content for logging (remove newline characters)
				const commandContent = command.replace(/\r?\n|\r/g, '');

				// Emit command event for logging
				const commandMessage: SerialMessage = {
					content: commandContent,
					id: crypto.randomUUID(),
					timestamp: new Date(),
					type: 'command',
				};

				const event = new CustomEvent('serialMessage', { detail: commandMessage });
				window.dispatchEvent(event);

				resolve(true);

				// Small delay between commands to prevent overwhelming the device
				await new Promise((resolve) => setTimeout(resolve, 50));
			} catch (error: any) {
				console.error('Error sending command:', error);
				setStats((prev) => ({ ...prev, errors: prev.errors + 1 }));
				reject(error);
			}
		}

		processingCommandRef.current = false;
	}, []);

	// Enhanced command sending with queue management
	const sendCommand = useCallback(
		async (command: string): Promise<boolean> => {
			return new Promise((resolve, reject) => {
				if (connectionState !== ConnectionState.CONNECTED || !writerRef.current) {
					toast.error('Not connected to device');
					resolve(false);
					return;
				}

				// Add to command queue
				commandQueueRef.current.push({
					command,
					reject,
					resolve,
					timestamp: Date.now(),
				});

				// Process queue if not already processing
				if (!processingCommandRef.current) {
					processCommandQueue();
				}
			});
		},
		[connectionState, processCommandQueue],
	);

	// Update signal settings
	const updateSignalSettings = useCallback(
		async (dtr: boolean, rts: boolean) => {
			setDtrEnabled(dtr);
			setRtsEnabled(rts);

			// Save settings to localStorage
			if (typeof localStorage !== 'undefined') {
				localStorage.setItem('dtrOn', dtr.toString());
				localStorage.setItem('rtsOn', rts.toString());
			}

			if (!portRef.current || connectionState !== ConnectionState.CONNECTED) {
				toast.success('Settings saved for next connection');
				return;
			}

			try {
				await portRef.current.setSignals({
					dataTerminalReady: dtr,
					requestToSend: rts,
				});

				toast.success('Signal settings updated');
			} catch (error: any) {
				console.error('Error updating signal settings:', error);
				toast.error(`Failed to update settings: ${error.message || 'Unknown error'}`);
				setStats((prev) => ({ ...prev, errors: prev.errors + 1 }));
			}
		},
		[connectionState],
	);

	// Update uptime
	useEffect(() => {
		const interval = setInterval(() => {
			if (stats.connectTime && connectionState === ConnectionState.CONNECTED) {
				setStats((prev) => ({
					...prev,
					uptime: Date.now() - (prev.connectTime?.getTime() || 0),
				}));
			}
		}, 1000);

		return () => clearInterval(interval);
	}, [stats.connectTime, connectionState]);

	// Clean up on unmount
	useEffect(() => {
		return () => {
			// Attempt to close any open connections
			if (readerRef.current || writerRef.current || portRef.current) {
				disconnectSerial();
			}
		};
	}, [disconnectSerial]);

	return {
		checkForExistingDevices,
		clearBuffer: () => {
			dataBufferRef.current = '';
		},
		connectionState,
		connectSerial,
		deviceInfo,
		disconnectSerial,
		dtrEnabled,
		errorMessage,
		isWebSerialSupported,
		parserOptions,
		resetStats: () =>
			setStats({
				bytesReceived: 0,
				bytesSent: 0,
				connectTime: new Date(),
				errors: 0,
				lastActivity: new Date(),
				messagesReceived: 0,
				messagesSent: 0,
				uptime: 0,
			}),
		// Enhanced features
		rtsEnabled,
		sendCommand,
		setParserOptions,
		// Utility functions
		stats,
		updateSignalSettings,
	};
}
