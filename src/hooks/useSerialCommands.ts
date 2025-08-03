import { useCallback } from 'react';

import { useSerialConnectionContext } from '@/providers/SerialConnectionProvider';

import { ConnectionState } from '@/hooks/useSerialConnection';

/**
 * Hook that provides common serial commands for STEM Cube
 * to be reused across components
 */
export const useSerialCommands = () => {
	const { connectionState, sendCommand } = useSerialConnectionContext();

	// Check if device is connected
	const isConnected = connectionState === ConnectionState.CONNECTED;

	// Start the program
	const startProgram = useCallback(() => {
		if (isConnected) {
			sendCommand(' hello\r ');
		}
	}, [isConnected, sendCommand]);

	// Stop the program
	const stopProgram = useCallback(() => {
		if (isConnected) {
			sendCommand('\r');
		}
	}, [isConnected, sendCommand]);
	// Clear the screen
	const clearScreen = useCallback(() => {
		if (isConnected) {
			sendCommand('bye');
		}
	}, [isConnected, sendCommand]);

	// Reset the device
	const resetDevice = useCallback(() => {
		if (isConnected) {
			sendCommand('\r bye \r');
		}
	}, [isConnected, sendCommand]);

	// Post to device
	const postToDevice = useCallback(
		(code: string) => {
			if (isConnected) {
				sendCommand(` forget marker\r : marker ;\r ${code}\r startup: main`);
			}
		},
		[isConnected, sendCommand],
	);

	// Send code to the cube
	const sendToCube = useCallback(
		(code: string) => {
			if (isConnected) {
				sendCommand(` forget marker\r : marker ;\r cls\r drawrj45\r${code}`);
			}
		},
		[isConnected, sendCommand],
	);

	// Set as startup
	const setAsStartup = useCallback(() => {
		if (isConnected) {
			sendCommand('startup: main');
		}
	}, [isConnected, sendCommand]);

	return {
		clearScreen,
		connectionState,
		isConnected,
		postToDevice,
		resetDevice,
		sendCommand: (cmd: string) => isConnected && sendCommand(cmd),
		sendToCube,
		setAsStartup,
		startProgram,
		stopProgram,
	};
};
