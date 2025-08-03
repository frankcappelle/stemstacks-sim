import { useEffect, useState } from 'react';

import { Activity, AlertTriangle, CheckCircle, Clock, WifiOff, Zap } from 'lucide-react';

import { useSerialConnectionContext } from '@/providers/SerialConnectionProvider';

import { ConnectionState } from '@/hooks/useSerialConnection';

interface ConnectionDiagnosticsProps {
	className?: string;
}

export function ConnectionDiagnostics({ className = '' }: ConnectionDiagnosticsProps) {
	const { connectionState, stats, errorMessage, deviceInfo } = useSerialConnectionContext();
	const [healthScore, setHealthScore] = useState<number>(0);

	// Calculate connection health score
	useEffect(() => {
		if (!stats) {
			setHealthScore(0);
			return;
		}

		let score = 0;

		// Base score for being connected
		if (connectionState === ConnectionState.CONNECTED) {
			score += 40;
		} else if (connectionState === ConnectionState.RECONNECTING) {
			score += 20;
		}

		// Data flow health
		if (stats.messagesReceived > 0 && stats.messagesSent > 0) {
			score += 30;
		} else if (stats.messagesReceived === 0 && stats.messagesSent === 0) {
			// No data activity detected - try sending a command
		}

		// Error rate
		const totalMessages = stats.messagesReceived + stats.messagesSent;
		if (totalMessages > 0) {
			const errorRate = stats.errors / totalMessages;
			if (errorRate < 0.01) {
				score += 20; // Less than 1% error rate
			} else if (errorRate < 0.05) {
				score += 10; // Less than 5% error rate
			} else {
				// High error rate detected - check device and cable
			}
		}

		// Uptime bonus
		if (stats.uptime > 60000) {
			// More than 1 minute
			score += 10;
		}

		setHealthScore(Math.max(0, Math.min(100, score)));
	}, [connectionState, stats]);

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

	// Get health color
	const getHealthColor = (score: number) => {
		if (score >= 80) return 'text-green-600';
		if (score >= 60) return 'text-yellow-600';
		if (score >= 40) return 'text-orange-600';
		return 'text-red-600';
	};

	// Get health status
	const getHealthStatus = (score: number) => {
		if (score >= 80) return 'Excellent';
		if (score >= 60) return 'Good';
		if (score >= 40) return 'Fair';
		if (score >= 20) return 'Poor';
		return 'Critical';
	};

	// Get status badge style
	const getStatusBadgeStyle = () => {
		const baseStyle = 'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium';
		switch (connectionState) {
			case ConnectionState.CONNECTED:
				return `${baseStyle} bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400`;
			case ConnectionState.RECONNECTING:
				return `${baseStyle} bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400`;
			case ConnectionState.ERROR:
				return `${baseStyle} bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400`;
			default:
				return `${baseStyle} bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400`;
		}
	};

	return (
		<div className={`rounded-lg border bg-card shadow-sm ${className}`}>
			<div className="p-4 pb-3">
				<div className="flex items-center gap-2 mb-1">
					<Activity className="h-4 w-4" />
					<h3 className="text-sm font-semibold">Connection Diagnostics</h3>
				</div>
				<p className="text-xs text-muted-foreground">
					Real-time connection health and performance metrics
				</p>
			</div>
			<div className="p-4 pt-0 space-y-4">
				{/* Connection Status */}
				<div className="flex items-center justify-between">
					<span className="text-sm font-medium">Status</span>
					<span className={getStatusBadgeStyle()}>
						{connectionState === ConnectionState.CONNECTED && (
							<CheckCircle className="h-3 w-3 mr-1" />
						)}
						{connectionState === ConnectionState.RECONNECTING && (
							<WifiOff className="h-3 w-3 mr-1" />
						)}
						{connectionState === ConnectionState.ERROR && (
							<AlertTriangle className="h-3 w-3 mr-1" />
						)}
						{connectionState.charAt(0).toUpperCase() + connectionState.slice(1)}
					</span>
				</div>

				{/* Health Score */}
				{stats && (
					<div className="space-y-2">
						<div className="flex items-center justify-between">
							<span className="text-sm font-medium">Health Score</span>
							<span className={`text-sm font-bold ${getHealthColor(healthScore)}`}>
								{healthScore}/100 ({getHealthStatus(healthScore)})
							</span>
						</div>
						{/* Custom progress bar */}
						<div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
							<div
								className={`h-2 rounded-full transition-all duration-300 ${
									healthScore >= 80
										? 'bg-green-600'
										: healthScore >= 60
											? 'bg-yellow-600'
											: healthScore >= 40
												? 'bg-orange-600'
												: 'bg-red-600'
								}`}
								style={{ width: `${healthScore}%` }}
							/>
						</div>
					</div>
				)}

				{/* Key Metrics */}
				{stats && (
					<div className="grid grid-cols-2 gap-3 text-xs">
						<div className="space-y-1">
							<div className="flex items-center gap-1">
								<Zap className="h-3 w-3" />
								<span>Data Flow</span>
							</div>
							<div className="text-muted-foreground">↓ {formatBytes(stats.bytesReceived)}</div>
							<div className="text-muted-foreground">↑ {formatBytes(stats.bytesSent)}</div>
						</div>
						<div className="space-y-1">
							<div className="flex items-center gap-1">
								<Clock className="h-3 w-3" />
								<span>Timing</span>
							</div>
							<div className="text-muted-foreground">Uptime: {formatUptime(stats.uptime)}</div>
							{stats.lastActivity && (
								<div className="text-muted-foreground">
									Last: {stats.lastActivity.toLocaleTimeString()}
								</div>
							)}
						</div>
					</div>
				)}

				{/* Error Information */}
				{stats && stats.errors > 0 && (
					<div className="p-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded">
						<div className="flex items-center gap-1 text-red-700 dark:text-red-400">
							<AlertTriangle className="h-3 w-3" />
							<span className="text-xs font-medium">Errors Detected</span>
						</div>
						<div className="text-xs text-red-600 dark:text-red-300 mt-1">
							{stats.errors} error(s) occurred during this session
						</div>
					</div>
				)}

				{/* Current Error Message */}
				{errorMessage && connectionState === ConnectionState.ERROR && (
					<div className="p-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded">
						<div className="text-xs text-red-700 dark:text-red-400 font-medium">Current Error:</div>
						<div className="text-xs text-red-600 dark:text-red-300 mt-1">{errorMessage}</div>
					</div>
				)}

				{/* Device Info */}
				{deviceInfo && (
					<div className="pt-2 border-t">
						<div className="text-sm font-medium mb-1">Device</div>
						<div className="text-xs text-muted-foreground">{deviceInfo.name}</div>
						{deviceInfo.vendorId && deviceInfo.productId && (
							<div className="text-xs text-muted-foreground">
								VID: 0x{deviceInfo.vendorId.toString(16).padStart(4, '0')}
								PID: 0x{deviceInfo.productId.toString(16).padStart(4, '0')}
							</div>
						)}
					</div>
				)}
			</div>
		</div>
	);
}
