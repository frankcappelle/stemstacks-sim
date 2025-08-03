import type { ReactNode } from 'react';
import { createContext, useContext } from 'react';

import { useSerialConnection } from '@/hooks/useSerialConnection';

// Create context with a default undefined value
export const SerialConnectionContext = createContext<
	ReturnType<typeof useSerialConnection> | undefined
>(undefined);

// Provider component
export function SerialConnectionProvider({ children }: { children: ReactNode }) {
	// Use the hook to get connection state and methods
	const connection = useSerialConnection();

	// Provide the connection context to all children
	return (
		<SerialConnectionContext.Provider value={connection}>
			{children}
		</SerialConnectionContext.Provider>
	);
}

// Custom hook to use the connection context
export function useSerialConnectionContext() {
	const context = useContext(SerialConnectionContext);

	if (context === undefined) {
		throw new Error('useSerialConnectionContext must be used within a SerialConnectionProvider');
	}

	return context;
}
