import type { KeyboardEvent } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

import {
	Activity,
	ArrowDown,
	ArrowDownUp,
	ChevronDown,
	ChevronUp,
	Copy,
	Download,
	Expand,
	Search,
	SendHorizonal,
	Settings,
	Trash,
	Wifi,
	WifiOff,
	X,
} from 'lucide-react';

// Add a style for search result animation - optimized for performance
const searchHighlightStyle = `
  @keyframes searchHighlightPulse {
    0% { background-color: rgba(255, 255, 0, 0.6); }
    50% { background-color: rgba(255, 255, 0, 0.3); }
    100% { background-color: rgba(255, 255, 0, 0.6); }
  }
  
  .search-highlight-pulse {
    animation: searchHighlightPulse 0.5s ease-in-out 2;
    will-change: background-color;
    contain: paint;
  }
  
  /* Optimize rendering performance for search results */
  [data-is-current-result="true"] {
    position: relative;
    z-index: 1;
    contain: paint;
    will-change: background-color;
  }
`;

// Create a style element for the search highlight styles
const createStyleElement = () => {
	const style = document.createElement('style');
	style.textContent = searchHighlightStyle;
	return style;
};

import { useSerialConnectionContext } from '@/providers/SerialConnectionProvider';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

import { ConnectionState, type SerialMessage } from '@/hooks/useSerialConnection';

interface SerialTerminalProps {
	className?: string;
	maxLines?: number;
	maxHistory?: number;
}

// Newline mode options
const NEWLINE_MODES = {
	CR: { label: 'CR', value: '\r' },
	CRLF: { label: 'CRLF', value: '\r\n' },
	LF: { label: 'LF', value: '\n' },
} as const;

type NewlineMode = keyof typeof NEWLINE_MODES;

// Common Forth commands for auto-completion
const FORTH_COMMANDS = [
	'words',
	'see',
	'forget',
	'marker',
	'startup',
	'main',
	'init_ports',
	'bye',
	'dup',
	'drop',
	'swap',
	'over',
	'rot',
	'pick',
	'roll',
	'if',
	'then',
	'else',
	'begin',
	'until',
	'while',
	'repeat',
	'do',
	'loop',
	'variable',
	'constant',
	'create',
	'allot',
	'cells',
	'cell+',
	'@',
	'!',
	'c@',
	'c!',
	'+',
	'-',
	'*',
	'/',
	'mod',
	'and',
	'or',
	'xor',
	'emit',
	'type',
	'cr',
	'space',
	'spaces',
	'.',
	'u.',
	'hex',
	'decimal',
	'compiletoflash',
	'compiletoram',
	'eraseflash',
];

export function SerialTerminal({
	className = '',
	maxLines = 500,
	maxHistory = 50,
}: SerialTerminalProps) {
	const { connectionState, sendCommand, stats } = useSerialConnectionContext();
	const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
	const [enhancedMessages, setEnhancedMessages] = useState<SerialMessage[]>([]);
	const [commandInput, setCommandInput] = useState<string>('');
	const [commandHistory, setCommandHistory] = useState<string[]>([]);
	const [historyIndex, setHistoryIndex] = useState<number>(-1);
	const [useEnhancedMode, setUseEnhancedMode] = useState<boolean>(false);
	const scrollAreaRef = useRef<HTMLDivElement>(null);
	const expandedScrollAreaRef = useRef<HTMLDivElement>(null);
	const commandInputRef = useRef<HTMLInputElement>(null);
	const [autoScroll, setAutoScroll] = useState<boolean>(true);
	const scrollViewportRef = useRef<HTMLDivElement>(null);
	const expandedScrollViewportRef = useRef<HTMLDivElement>(null);
	const [scrollAreaReady, setScrollAreaReady] = useState(false);
	const [expandedScrollAreaReady, setExpandedScrollAreaReady] = useState(false);

	// Expanded mode state
	const [isExpanded, setIsExpanded] = useState<boolean>(false);

	// Enhanced terminal features (only for expanded mode)
	const [showSearch, setShowSearch] = useState<boolean>(false);
	const [searchTerm, setSearchTerm] = useState<string>('');
	const [searchResults, setSearchResults] = useState<number[]>([]);
	const [currentSearchIndex, setCurrentSearchIndex] = useState<number>(-1);
	const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
	const [suggestions, setSuggestions] = useState<string[]>([]);
	const [selectedSuggestion, setSelectedSuggestion] = useState<number>(-1);
	const [fontSize, setFontSize] = useState<number>(12);
	const searchInputRef = useRef<HTMLInputElement>(null);

	// Newline mode settings
	const [receivedNewlineMode, setReceivedNewlineMode] = useState<NewlineMode>('CRLF');
	const [transmittedNewlineMode, setTransmittedNewlineMode] = useState<NewlineMode>('LF');

	// Helper function to normalize line endings based on receivedNewlineMode
	const normalizeLineEndings = useCallback(
		(data: string): string => {
			if (!data) return data;

			// First, normalize all line endings to LF for processing
			const normalized = data.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

			// Then convert to the selected received newline mode
			switch (receivedNewlineMode) {
				case 'CRLF':
					return normalized.replace(/\n/g, '\r\n');
				case 'CR':
					return normalized.replace(/\n/g, '\r');
				case 'LF':
					return normalized; // Already normalized to LF
				default:
					return normalized;
			}
		},
		[receivedNewlineMode],
	);

	// Find and store a reference to the actual scrollable viewport
	useEffect(() => {
		if (scrollAreaRef.current) {
			// Look for the viewport element (Radix UI specific class)
			const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
			if (viewport instanceof HTMLDivElement) {
				scrollViewportRef.current = viewport;
				setScrollAreaReady(true);

				// Initial scroll to bottom once viewport is ready
				setTimeout(() => {
					if (viewport && autoScroll) {
						viewport.scrollTop = viewport.scrollHeight;
					}
				}, 100);
			}
		}
	}, [autoScroll]);

	// Find and store a reference to the expanded mode scrollable viewport
	useEffect(() => {
		if (isExpanded && expandedScrollAreaRef.current) {
			// Look for the viewport element (Radix UI specific class)
			const viewport = expandedScrollAreaRef.current.querySelector(
				'[data-radix-scroll-area-viewport]',
			);
			if (viewport instanceof HTMLDivElement) {
				expandedScrollViewportRef.current = viewport;
				setExpandedScrollAreaReady(true);

				// Initial scroll to bottom once expanded viewport is ready
				setTimeout(() => {
					if (viewport && autoScroll) {
						viewport.scrollTop = viewport.scrollHeight;
					}
				}, 100);
			}
		}
	}, [isExpanded, autoScroll]);

	// Specific effect to handle initial load scrolling
	useEffect(() => {
		// This effect runs once on component mount to ensure initial scrolling
		if (autoScroll) {
			// Use multiple timers with increasing delays to ensure scrolling happens
			// even if content loads after the component is mounted
			const timers = [100, 300, 500, 1000].map((delay) =>
				setTimeout(() => {
					// Try to scroll both viewports
					if (scrollViewportRef.current) {
						scrollViewportRef.current.scrollTop = scrollViewportRef.current.scrollHeight;
					}

					if (isExpanded && expandedScrollViewportRef.current) {
						expandedScrollViewportRef.current.scrollTop =
							expandedScrollViewportRef.current.scrollHeight;
					}
				}, delay),
			);

			// Clean up timers
			return () => {
				timers.forEach((timer) => clearTimeout(timer));
			};
		}
	}, [autoScroll, isExpanded]); // Add missing dependencies

	// Auto-scroll whenever terminal output changes - optimized with throttling
	useEffect(() => {
		// Only run this effect if auto-scroll is enabled and we have output
		if (
			!scrollAreaReady ||
			!autoScroll ||
			(terminalOutput.length === 0 && enhancedMessages.length === 0)
		) {
			return;
		}

		// Use requestAnimationFrame for smoother scrolling
		// This ensures the scroll happens after the browser has updated the DOM
		const scrollFrame = requestAnimationFrame(() => {
			const viewport = scrollViewportRef.current;
			if (viewport) {
				viewport.scrollTop = viewport.scrollHeight;
			}

			// Also scroll the expanded viewport if it exists and expanded mode is active
			if (isExpanded && expandedScrollViewportRef.current && expandedScrollAreaReady) {
				expandedScrollViewportRef.current.scrollTop =
					expandedScrollViewportRef.current.scrollHeight;
			}

			// Add a backup timeout to ensure scrolling happens even if RAF timing is off
			setTimeout(() => {
				if (viewport) {
					viewport.scrollTop = viewport.scrollHeight;
				}

				if (isExpanded && expandedScrollViewportRef.current && expandedScrollAreaReady) {
					expandedScrollViewportRef.current.scrollTop =
						expandedScrollViewportRef.current.scrollHeight;
				}
			}, 10);
		});

		// Clean up
		return () => cancelAnimationFrame(scrollFrame);
	}, [
		terminalOutput.length, // Only depend on length for better performance
		enhancedMessages.length,
		autoScroll,
		scrollAreaReady,
		expandedScrollAreaReady,
		isExpanded,
	]);

	// Listen for enhanced serial messages - always store messages regardless of view mode
	useEffect(() => {
		const handleEnhancedSerialMessage = (event: Event) => {
			const customEvent = event as CustomEvent<SerialMessage>;
			const message = customEvent.detail;

			// Normalize the message content based on receivedNewlineMode
			const normalizedMessage = {
				...message,
				content: normalizeLineEndings(message.content),
			};

			// Always store enhanced messages, regardless of view mode
			setEnhancedMessages((prev) => {
				const newMessages = [...prev, normalizedMessage];
				// Limit the number of messages to prevent memory issues
				if (newMessages.length > maxLines) {
					return newMessages.slice(-maxLines);
				}
				return newMessages;
			});
		};

		// Add event listener for enhanced serial messages
		window.addEventListener('serialMessage', handleEnhancedSerialMessage);

		// Clean up
		return () => {
			window.removeEventListener('serialMessage', handleEnhancedSerialMessage);
		};
	}, [maxLines, normalizeLineEndings]);

	// Listen for legacy serial data (backward compatibility) - always store data regardless of view mode
	useEffect(() => {
		const handleSerialData = (event: Event) => {
			const customEvent = event as CustomEvent;
			if (customEvent.detail) {
				setTerminalOutput((prev) => {
					// Process the incoming data to ensure proper formatting
					let data = customEvent.detail;
					// Normalize line endings based on receivedNewlineMode
					data = normalizeLineEndings(data);
					// Ensure it's treated as a single line
					const newLines = [...prev, data];
					// Limit the number of messages to prevent memory issues
					if (newLines.length > maxLines) {
						return newLines.slice(-maxLines);
					}
					return newLines;
				});
			}
		};

		// Add event listener for legacy serial data
		window.addEventListener('serialData', handleSerialData);

		// Clean up
		return () => {
			window.removeEventListener('serialData', handleSerialData);
		};
	}, [maxLines, normalizeLineEndings]);

	// Update command suggestions based on input (only in expanded mode) - optimized with debouncing
	useEffect(() => {
		if (!isExpanded) return;

		// Debounce suggestions for better performance during typing
		const debounceTimer = setTimeout(() => {
			const trimmedInput = commandInput.trim();
			if (trimmedInput && trimmedInput.length > 1) {
				// Convert to lowercase once outside the filter for performance
				const lowerInput = trimmedInput.toLowerCase();

				// Use a more efficient search approach
				const filtered = FORTH_COMMANDS.filter((cmd) => cmd.toLowerCase().startsWith(lowerInput));

				// Only update state if we have changes
				if (filtered.length > 0) {
					setSuggestions(filtered.slice(0, 5)); // Limit to 5 suggestions
					setShowSuggestions(true);
				} else {
					setShowSuggestions(false);
					setSuggestions([]);
				}
			} else {
				setShowSuggestions(false);
				setSuggestions([]);
			}
			setSelectedSuggestion(-1);
		}, 150); // 150ms debounce

		// Clean up
		return () => clearTimeout(debounceTimer);
	}, [commandInput, isExpanded]);

	// Function to scroll to a specific search result - optimized
	const scrollToSearchResult = (resultIndex: number) => {
		if (!isExpanded || searchResults.length === 0) return;

		// Use the expanded viewport reference since search only works in expanded mode
		const viewport = expandedScrollViewportRef.current;
		if (!viewport) {
			// Use requestAnimationFrame for better performance than setTimeout
			requestAnimationFrame(() => scrollToSearchResult(resultIndex));
			return;
		}

		const index = searchResults[resultIndex];
		if (index === undefined) return;

		// Get the element ID based on the index
		const elementId = `terminal-line-${index}`;
		const element = document.getElementById(elementId);
		if (!element) return;

		try {
			// Use more efficient selector for current result
			const currentResultElement = document.querySelector(
				`[data-search-index="${resultIndex}"][data-is-current-result="true"]`,
			);
			if (currentResultElement) {
				// Toggle classes rather than adding and removing with setTimeout
				currentResultElement.classList.add('search-highlight-pulse');
				requestAnimationFrame(() => {
					// Remove in next frame to ensure animation starts
					setTimeout(() => {
						currentResultElement.classList.remove('search-highlight-pulse');
					}, 1000);
				});
			}

			// Calculate the element's position relative to the viewport
			const elementRect = element.getBoundingClientRect();
			const viewportRect = viewport.getBoundingClientRect();

			// Check if element is already fully in view - if so, don't scroll
			const isInView =
				elementRect.top >= viewportRect.top && elementRect.bottom <= viewportRect.bottom;

			if (!isInView) {
				// Calculate the scroll position needed to center the element
				const scrollTop =
					viewport.scrollTop +
					(elementRect.top - viewportRect.top) -
					viewportRect.height / 2 +
					elementRect.height / 2;

				// Scroll to the calculated position - use auto for better performance in some browsers
				viewport.scrollTo({
					behavior: 'smooth',
					top: scrollTop,
				});
			}
		} catch (_e) {
			// Simpler fallback - just use scrollIntoView
			element.scrollIntoView({ behavior: 'smooth', block: 'center' });
		}
	};

	// Search functionality (only in expanded mode) - debounced for performance
	// biome-ignore lint/correctness/useExhaustiveDependencies(scrollToSearchResult): suppress dependency scrollToSearchResult
	useEffect(() => {
		if (!isExpanded) return;

		// Debounce search to avoid excessive processing during typing
		const debounceTimer = setTimeout(() => {
			if (searchTerm) {
				const searchLower = searchTerm.toLowerCase();
				const results: number[] = [];

				// Use more efficient search with early returns when possible
				if (useEnhancedMode) {
					// Use faster array methods
					const indices = enhancedMessages
						.map((message, index) =>
							message.content.toLowerCase().includes(searchLower) ? index : -1,
						)
						.filter((index) => index !== -1);
					results.push(...indices);
				} else {
					// Batch operations for better performance
					for (let i = 0; i < terminalOutput.length; i++) {
						if (terminalOutput[i].toLowerCase().includes(searchLower)) {
							results.push(i);
						}
					}
				}

				setSearchResults(results);
				setCurrentSearchIndex(results.length > 0 ? 0 : -1);

				// Only scroll if we have results
				if (results.length > 0) {
					// Use a single RAF for better performance, with a backup timeout
					requestAnimationFrame(() => {
						scrollToSearchResult(0);
						// Backup timeout in case RAF doesn't work with the ScrollArea
						setTimeout(() => scrollToSearchResult(0), 100);
					});
				}
			} else {
				setSearchResults([]);
				setCurrentSearchIndex(-1);
			}
		}, 250); // 250ms debounce

		// Clean up timeout
		return () => clearTimeout(debounceTimer);
	}, [searchTerm, terminalOutput, enhancedMessages, useEnhancedMode, isExpanded]);

	// Clear terminal output - always clear both storage types
	const clearTerminal = () => {
		setTerminalOutput([]);
		setEnhancedMessages([]);
		setSearchTerm('');
		setSearchResults([]);
	};

	// Toggle auto-scroll
	const toggleAutoScroll = () => {
		const newAutoScroll = !autoScroll;
		setAutoScroll(newAutoScroll);

		// If enabling auto-scroll, immediately scroll to bottom
		if (newAutoScroll) {
			// Use a more reliable approach to ensure scroll happens after state update
			setTimeout(() => {
				if (scrollAreaReady) {
					const viewport = scrollViewportRef.current;
					if (viewport) {
						viewport.scrollTop = viewport.scrollHeight;
					}
				}

				if (isExpanded && expandedScrollAreaReady) {
					const expandedViewport = expandedScrollViewportRef.current;
					if (expandedViewport) {
						expandedViewport.scrollTop = expandedViewport.scrollHeight;
					}
				}
			}, 0);
		}
	};

	// Toggle enhanced mode - retain history
	const toggleEnhancedMode = () => {
		setUseEnhancedMode((prev) => !prev);
		// Keep history when switching modes
	};

	// Copy terminal content to clipboard (only in expanded mode)
	const copyToClipboard = async () => {
		if (!isExpanded) return;

		const content = useEnhancedMode
			? enhancedMessages
					.map((msg) => `[${msg.timestamp.toLocaleTimeString()}] ${msg.content}`)
					.join('\n')
			: terminalOutput.join('\n');

		try {
			await navigator.clipboard.writeText(content);
			// Could add a toast notification here
		} catch (err) {
			console.error('Failed to copy to clipboard:', err);
		}
	};

	// Export terminal content (only in expanded mode)
	const exportTerminal = () => {
		if (!isExpanded) return;

		const content = useEnhancedMode
			? enhancedMessages
					.map(
						(msg) =>
							`[${msg.timestamp.toLocaleTimeString()}] [${msg.type.toUpperCase()}] ${msg.content}`,
					)
					.join('\n')
			: terminalOutput.join('\n');

		const blob = new Blob([content], { type: 'text/plain' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `terminal-output-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.txt`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};

	// Handle sending a command with custom newline mode
	const handleSendCommand = async () => {
		// Always add command to terminal with a prefix to distinguish it
		setTerminalOutput((prev) => [...prev, `> ${commandInput}`]);

		// Add to command history if not already the most recent command
		if (commandHistory.length === 0 || commandHistory[0] !== commandInput) {
			setCommandHistory((prev) => {
				const newHistory = [commandInput, ...prev];
				if (newHistory.length > maxHistory) {
					return newHistory.slice(0, maxHistory);
				}
				return newHistory;
			});
		}

		// Force scroll to bottom after adding command
		requestAnimationFrame(() => {
			// Scroll the appropriate viewport based on current mode
			const viewport = isExpanded ? expandedScrollViewportRef.current : scrollViewportRef.current;
			if (viewport && autoScroll) {
				viewport.scrollTop = viewport.scrollHeight;
			}
		});

		// Send the command with the selected newline mode
		const commandToSend = commandInput + NEWLINE_MODES[transmittedNewlineMode].value;
		await sendCommand(commandToSend);

		// Reset the input and history index
		setCommandInput('');
		setHistoryIndex(-1);
		if (isExpanded) {
			setShowSuggestions(false);
		}

		// Focus back on the input
		commandInputRef.current?.focus();

		// Force another scroll after command has been processed
		setTimeout(() => {
			const viewport = isExpanded ? expandedScrollViewportRef.current : scrollViewportRef.current;
			if (viewport && autoScroll) {
				viewport.scrollTop = viewport.scrollHeight;
			}
		}, 50);
	};

	// Handle command history navigation
	const navigateHistory = (direction: 'up' | 'down') => {
		if (commandHistory.length === 0) return;

		let newIndex = historyIndex;

		if (direction === 'up') {
			// Move back in history (older commands)
			newIndex = Math.min(commandHistory.length - 1, historyIndex + 1);
		} else {
			// Move forward in history (newer commands)
			newIndex = Math.max(-1, historyIndex - 1);
		}

		setHistoryIndex(newIndex);

		if (newIndex === -1) {
			// At the beginning of history (after newest command)
			setCommandInput('');
		} else {
			setCommandInput(commandHistory[newIndex]);
		}
	};

	// Toggle search functionality
	const toggleSearch = () => {
		const newShowSearch = !showSearch;
		setShowSearch(!showSearch);
		// searchInputRef.current?.focus();

		if (newShowSearch) {
			// When opening search, disable auto-scroll to prevent interference
			toggleAutoScroll();

			// Focus on search input after a short delay to ensure it's rendered
			setTimeout(() => {
				searchInputRef.current?.focus();
			}, 100);
		} else {
			// When closing search, clear search state
			setSearchTerm('');
			setSearchResults([]);
			setCurrentSearchIndex(-1);
		}
	};

	// Navigate search results (only in expanded mode)
	const navigateSearch = (direction: 'next' | 'prev') => {
		if (!isExpanded || searchResults.length === 0) return;

		let newIndex = currentSearchIndex;
		if (direction === 'next') {
			newIndex = (currentSearchIndex + 1) % searchResults.length;
		} else {
			newIndex = currentSearchIndex <= 0 ? searchResults.length - 1 : currentSearchIndex - 1;
		}
		setCurrentSearchIndex(newIndex);

		// Scroll to the search result
		// Use a small timeout to ensure the DOM is updated
		setTimeout(() => scrollToSearchResult(newIndex), 10);
	};

	// Handle suggestion selection (only in expanded mode)
	const selectSuggestion = (suggestion: string) => {
		if (!isExpanded) return;

		setCommandInput(suggestion);
		setShowSuggestions(false);
		commandInputRef.current?.focus();
	};

	// Handle keyboard events for command input
	const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			if (isExpanded && showSuggestions && selectedSuggestion >= 0) {
				selectSuggestion(suggestions[selectedSuggestion]);
			} else {
				handleSendCommand();
			}
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (isExpanded && showSuggestions) {
				setSelectedSuggestion((prev) => Math.max(-1, prev - 1));
			} else {
				navigateHistory('up');
			}
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (isExpanded && showSuggestions) {
				setSelectedSuggestion((prev) => Math.min(suggestions.length - 1, prev + 1));
			} else {
				navigateHistory('down');
			}
		} else if (e.key === 'Tab' && isExpanded) {
			e.preventDefault();
			if (showSuggestions && suggestions.length > 0) {
				selectSuggestion(suggestions[selectedSuggestion >= 0 ? selectedSuggestion : 0]);
			}
		} else if (e.key === 'Escape' && isExpanded) {
			setShowSuggestions(false);
			setShowSearch(false);
		} else if ((e.ctrlKey || e.metaKey) && isExpanded) {
			switch (e.key) {
				case 'f':
					e.preventDefault();
					toggleSearch();
					break;
				case 'c':
					if (e.shiftKey) {
						e.preventDefault();
						copyToClipboard();
					}
					break;
				case 'l':
					e.preventDefault();
					clearTerminal();
					break;
			}
		}
	};

	// Get message style based on type
	const getMessageStyle = (type: SerialMessage['type']) => {
		if (!isExpanded) {
			// Simple styling for basic mode
			switch (type) {
				case 'command':
					return 'text-blue-600 dark:text-blue-400 font-semibold';
				case 'error':
					return 'text-red-600 dark:text-red-400';
				case 'info':
					return 'text-yellow-600 dark:text-yellow-400';
				default:
					return 'text-foreground';
			}
		}

		const baseStyle = getThemeStyles();
		switch (type) {
			case 'command':
				return `${baseStyle.command} font-semibold`;
			case 'error':
				return baseStyle.error;
			case 'info':
				return baseStyle.info;
			default:
				return baseStyle.response;
		}
	};

	// Get theme-specific styles (only for expanded mode)
	const getThemeStyles = () => {
		if (!isExpanded) {
			return {
				background: 'bg-card',
				command: 'text-blue-600 dark:text-blue-400',
				error: 'text-red-600 dark:text-red-400',
				info: 'text-yellow-600 dark:text-yellow-400',
				response: 'text-foreground',
				text: 'text-foreground',
			};
		}

		// Follow tailwind theme - use dark mode compatible styles
		return {
			background: 'bg-card',
			command: 'text-blue-600 dark:text-blue-400',
			error: 'text-red-600 dark:text-red-400',
			info: 'text-yellow-600 dark:text-yellow-400',
			response: 'text-foreground',
			text: 'text-foreground',
		};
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

	const themeStyles = getThemeStyles(); // Get styles for message formatting

	// Render basic terminal controls
	const renderBasicControls = () => (
		<div className="flex items-center gap-2">
			{/* Connection stats */}
			{stats && (
				<div className="flex items-center gap-3 text-xs text-muted-foreground">
					<div className="flex items-center gap-1">
						<ArrowDown className="h-3 w-3" />
						<span>{formatBytes(stats.bytesReceived)}</span>
					</div>
					<div className="flex items-center gap-1">
						<ArrowDown className="h-3 w-3 rotate-180" />
						<span>{formatBytes(stats.bytesSent)}</span>
					</div>
					{stats.errors > 0 && <span className="text-red-500">Errors: {stats.errors}</span>}
				</div>
			)}

			{/* Basic Controls */}
			<Button
				className="h-7 px-2"
				onClick={() => setIsExpanded(true)}
				size="sm"
				title="Expand terminal"
				variant="ghost"
			>
				<Expand className="h-4 w-4" />
			</Button>
			<Button
				className={`h-7 px-2 ${autoScroll ? 'text-blue-500 dark:text-blue-400' : 'text-muted-foreground'}`}
				onClick={toggleAutoScroll}
				size="sm"
				title={autoScroll ? 'Auto-scroll enabled' : 'Auto-scroll disabled'}
				variant="ghost"
			>
				{autoScroll ? <ArrowDownUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
			</Button>
			<Button
				className="h-7 px-2"
				onClick={clearTerminal}
				size="sm"
				title="Clear terminal"
				variant="ghost"
			>
				<Trash className="h-4 w-4" />
			</Button>
			<div
				className={`h-2 w-2 rounded-full ${
					connectionState === ConnectionState.CONNECTED
						? 'bg-green-500'
						: connectionState === ConnectionState.RECONNECTING
							? 'bg-yellow-500 animate-pulse'
							: 'bg-gray-400'
				}`}
				title={
					connectionState === ConnectionState.CONNECTED
						? 'Connected'
						: connectionState === ConnectionState.RECONNECTING
							? 'Reconnecting...'
							: 'Disconnected'
				}
			/>
		</div>
	);

	// Render enhanced terminal controls (for expanded mode)
	const renderEnhancedControls = () => (
		<div className="flex items-center gap-2">
			{/* Connection stats */}
			{stats && (
				<div className="flex items-center gap-3 text-xs text-muted-foreground">
					<div className="flex items-center gap-1">
						<ArrowDown className="h-3 w-3" />
						<span>{formatBytes(stats.bytesReceived)}</span>
					</div>
					<div className="flex items-center gap-1">
						<ArrowDown className="h-3 w-3 rotate-180" />
						<span>{formatBytes(stats.bytesSent)}</span>
					</div>
					{stats.uptime > 0 && (
						<div className="flex items-center gap-1">
							<Activity className="h-3 w-3" />
							<span>{formatUptime(stats.uptime)}</span>
						</div>
					)}
					{stats.errors > 0 && <span className="text-red-500">Errors: {stats.errors}</span>}
				</div>
			)}

			{/* Enhanced Controls */}
			<Button
				className="h-7 px-2"
				onClick={toggleSearch}
				size="sm"
				title="Search (Ctrl+F)"
				variant="ghost"
			>
				<Search className="h-4 w-4" />
			</Button>
			<Button
				className="h-7 px-2"
				onClick={copyToClipboard}
				size="sm"
				title="Copy to clipboard (Ctrl+Shift+C)"
				variant="ghost"
			>
				<Copy className="h-4 w-4" />
			</Button>
			<Button
				className="h-7 px-2"
				onClick={exportTerminal}
				size="sm"
				title="Export terminal output"
				variant="ghost"
			>
				<Download className="h-4 w-4" />
			</Button>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button className="h-7 px-2" size="sm" title="Terminal settings" variant="ghost">
						<Settings className="h-4 w-4" />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end" className="w-56">
					<DropdownMenuItem onClick={() => setFontSize((prev) => Math.max(8, prev - 1))}>
						Decrease Font Size
					</DropdownMenuItem>
					<DropdownMenuItem onClick={() => setFontSize((prev) => Math.min(20, prev + 1))}>
						Increase Font Size
					</DropdownMenuItem>
					<DropdownMenuSeparator />
					<div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
						Received Newline Mode
					</div>
					{Object.entries(NEWLINE_MODES).map(([key, mode]) => (
						<DropdownMenuItem
							className={receivedNewlineMode === key ? 'bg-accent' : ''}
							key={`rx-${key}`}
							onClick={() => setReceivedNewlineMode(key as NewlineMode)}
						>
							<div className="flex items-center justify-between w-full">
								<span>{mode.label}</span>
								{receivedNewlineMode === key && <span className="text-xs">✓</span>}
							</div>
						</DropdownMenuItem>
					))}
					<DropdownMenuSeparator />
					<div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
						Transmitted Newline Mode
					</div>
					{Object.entries(NEWLINE_MODES).map(([key, mode]) => (
						<DropdownMenuItem
							className={transmittedNewlineMode === key ? 'bg-accent' : ''}
							key={`tx-${key}`}
							onClick={() => setTransmittedNewlineMode(key as NewlineMode)}
						>
							<div className="flex items-center justify-between w-full">
								<span>{mode.label}</span>
								{transmittedNewlineMode === key && <span className="text-xs">✓</span>}
							</div>
						</DropdownMenuItem>
					))}
				</DropdownMenuContent>
			</DropdownMenu>
			<Button
				className="h-7 px-2"
				onClick={toggleEnhancedMode}
				size="sm"
				title={useEnhancedMode ? 'Switch to legacy mode' : 'Switch to enhanced mode'}
				variant="ghost"
			>
				{useEnhancedMode ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
			</Button>
			<Button
				className={`h-7 px-2 ${autoScroll ? 'text-blue-500 dark:text-blue-400' : 'text-muted-foreground'}`}
				onClick={toggleAutoScroll}
				size="sm"
				title={autoScroll ? 'Auto-scroll enabled' : 'Auto-scroll disabled'}
				variant="ghost"
			>
				{autoScroll ? <ArrowDownUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
			</Button>
			<Button
				className="h-7 px-2"
				onClick={clearTerminal}
				size="sm"
				title="Clear terminal (Ctrl+L)"
				variant="ghost"
			>
				<Trash className="h-4 w-4" />
			</Button>
			<div
				className={`h-2 w-2 rounded-full ${
					connectionState === ConnectionState.CONNECTED
						? 'bg-green-500'
						: connectionState === ConnectionState.RECONNECTING
							? 'bg-yellow-500 animate-pulse'
							: 'bg-gray-400'
				}`}
				title={
					connectionState === ConnectionState.CONNECTED
						? 'Connected'
						: connectionState === ConnectionState.RECONNECTING
							? 'Reconnecting...'
							: 'Disconnected'
				}
			/>
		</div>
	);

	// Render terminal content - optimized for performance
	const renderTerminalContent = () => {
		// Use memoization pattern to avoid unnecessary re-renders
		const searchIndexMap = new Map();

		// Pre-compute search result data for faster rendering
		if (isExpanded && searchResults.length > 0) {
			searchResults.forEach((lineIndex, resultIndex) => {
				searchIndexMap.set(lineIndex, {
					isCurrent: resultIndex === currentSearchIndex,
					searchIndex: resultIndex,
				});
			});
		}

		// Create a memo of search result styles for better performance
		const getSearchHighlightStyle = (index: number) => {
			if (!isExpanded) return '';

			const resultData = searchIndexMap.get(index);
			if (!resultData) return '';

			return resultData.isCurrent
				? 'bg-yellow-200 dark:bg-yellow-800/50'
				: 'bg-yellow-100 dark:bg-yellow-900/30';
		};

		return (
			<div
				className={`whitespace-pre-wrap overflow-x-auto ${themeStyles.text}`}
				id="terminalContent"
				style={{
					fontSize: isExpanded ? `${fontSize}px` : '12px',
					lineHeight: '1.4',
					minWidth: 'min-content',
				}}
			>
				{useEnhancedMode ? (
					// Enhanced mode with message types and timestamps
					enhancedMessages.length > 0 ? (
						enhancedMessages.map((message, index) => {
							const searchData = searchIndexMap.get(index);
							return (
								<div
									className={`my-0.5 terminal-line ${getMessageStyle(message.type)} ${getSearchHighlightStyle(index)}`}
									data-is-current-result={searchData?.isCurrent ? 'true' : 'false'}
									data-search-index={searchData ? searchData.searchIndex : -1}
									id={`terminal-line-${index}`}
									key={message.id}
								>
									<span className="text-xs text-muted-foreground mr-2">
										{message.timestamp.toLocaleTimeString()}
									</span>
									<span className="text-xs text-muted-foreground mr-2">
										[{message.type.toUpperCase()}]
									</span>
									<span>{message.content}</span>
								</div>
							);
						})
					) : connectionState !== ConnectionState.CONNECTED ? (
						<div className="text-muted-foreground italic">Not connected to device</div>
					) : (
						<div className="text-muted-foreground italic">Connected. Waiting for data...</div>
					)
				) : // Legacy mode
				terminalOutput.length > 0 ? (
					terminalOutput.map((line, index) => {
						const searchData = searchIndexMap.get(index);
						return (
							<div
								className={`my-0.5 terminal-line ${
									line.startsWith('>') ? 'text-blue-500 dark:text-blue-400 font-bold' : ''
								} ${getSearchHighlightStyle(index)}`}
								data-is-current-result={searchData?.isCurrent ? 'true' : 'false'}
								data-search-index={searchData ? searchData.searchIndex : -1}
								id={`terminal-line-${index}`}
								key={`terminal-line-${terminalOutput.length - index}`}
							>
								{line}
							</div>
						);
					})
				) : connectionState !== ConnectionState.CONNECTED ? (
					<div className="text-muted-foreground italic">Not connected to device</div>
				) : (
					<div className="text-muted-foreground italic">Connected. Waiting for data...</div>
				)}
			</div>
		);
	};

	// Render command input
	const renderCommandInput = () => (
		<div className="flex-shrink-0 border-t p-2 bg-card flex items-center gap-2 relative">
			<div className="flex-1 relative">
				<input
					className="w-full px-3 py-1.5 text-sm rounded-md bg-muted/50 border border-border focus:outline-none focus:ring-1 focus:ring-primary"
					disabled={connectionState !== ConnectionState.CONNECTED}
					onChange={(e) => setCommandInput(e.target.value)}
					onKeyDown={handleKeyDown}
					placeholder={
						isExpanded
							? `Type a command... (${NEWLINE_MODES[transmittedNewlineMode].label}) Tab for suggestions, Ctrl+F to search`
							: `Type a command... (${NEWLINE_MODES[transmittedNewlineMode].label})`
					}
					ref={commandInputRef}
					style={{ fontSize: isExpanded ? `${fontSize}px` : '12px' }}
					type="text"
					value={commandInput}
				/>

				{/* Command suggestions dropdown (only in expanded mode) */}
				{isExpanded && showSuggestions && suggestions.length > 0 && (
					<div className="absolute bottom-full left-0 right-0 mb-1 bg-popover border rounded-md shadow-lg z-10 max-h-32 overflow-y-auto">
						{suggestions.map((suggestion, index) => (
							<div
								className={`px-3 py-1 text-sm cursor-pointer hover:bg-accent ${
									index === selectedSuggestion ? 'bg-accent' : ''
								}`}
								key={suggestion}
								onClick={() => selectSuggestion(suggestion)}
								onKeyDown={(e) => {
									if (e.key === 'Enter' || e.key === ' ') {
										e.preventDefault();
										selectSuggestion(suggestion);
									}
								}}
								role="button"
								tabIndex={0}
							>
								{suggestion}
							</div>
						))}
					</div>
				)}

				{commandHistory.length > 0 && (
					<div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
						<Button
							className="h-5 w-5 p-0 text-muted-foreground hover:text-foreground"
							disabled={historyIndex >= commandHistory.length - 1}
							onClick={() => navigateHistory('up')}
							size="sm"
							title="Previous command"
							variant="ghost"
						>
							<ChevronUp className="h-3 w-3" />
						</Button>
						<Button
							className="h-5 w-5 p-0 text-muted-foreground hover:text-foreground"
							disabled={historyIndex <= -1}
							onClick={() => navigateHistory('down')}
							size="sm"
							title="Next command"
							variant="ghost"
						>
							<ChevronDown className="h-3 w-3" />
						</Button>
					</div>
				)}
			</div>
			<Button
				className="h-8 px-3 flex-shrink-0"
				disabled={connectionState !== ConnectionState.CONNECTED}
				onClick={handleSendCommand}
				size="sm"
				title={`Send command with ${NEWLINE_MODES[transmittedNewlineMode].label} newline`}
				variant="default"
			>
				<SendHorizonal className="h-4 w-4 mr-1" />
				<span className="text-xs">Send</span>
				{isExpanded && (
					<span className="text-xs ml-1 opacity-70">
						({NEWLINE_MODES[transmittedNewlineMode].label})
					</span>
				)}
			</Button>
		</div>
	);

	// Add styles to document head on mount
	useEffect(() => {
		const styleElement = createStyleElement();
		document.head.appendChild(styleElement);

		return () => {
			document.head.removeChild(styleElement);
		};
	}, []);

	return (
		<>
			{/* Basic Terminal */}
			<div
				className={`flex flex-col w-full h-full rounded-lg border bg-card shadow-sm transition-all duration-300 hover:shadow-md ${className}`}
			>
				{/* Basic header */}
				<div className="flex items-center justify-between px-3 py-2 border-b bg-muted/30">
					<div className="flex items-center gap-2">
						<h3 className="text-sm font-medium">Serial Terminal</h3>
					</div>
					{renderBasicControls()}
				</div>

				{/* Main content area */}
				<div className="flex flex-col flex-1 min-h-0">
					{/* Scrollable terminal output area */}
					<div className="flex-1 min-h-0 overflow-hidden">
						<ScrollArea className="h-full p-3 font-mono text-xs overflow-auto" ref={scrollAreaRef}>
							{renderTerminalContent()}
							<ScrollBar orientation="horizontal" />
							<ScrollBar orientation="vertical" />
						</ScrollArea>
					</div>

					{/* Command input */}
					{renderCommandInput()}
				</div>
			</div>

			{/* Expanded Terminal Dialog */}
			<Dialog onOpenChange={setIsExpanded} open={isExpanded}>
				<DialogContent className="max-w-6xl h-[80vh] flex flex-col">
					<DialogHeader>
						<DialogTitle className="flex items-center gap-2">
							Serial Terminal - Expanded Mode
							{useEnhancedMode && (
								<span className="text-xs text-muted-foreground bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded">
									Enhanced
								</span>
							)}
							{searchResults.length > 0 && (
								<span className="text-xs text-muted-foreground bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded">
									{currentSearchIndex + 1}/{searchResults.length}
								</span>
							)}
						</DialogTitle>
					</DialogHeader>

					{/* Enhanced controls */}
					<div className="flex items-center justify-end px-1 py-2 border-b bg-muted/30">
						{renderEnhancedControls()}
					</div>

					{/* Search bar (only in expanded mode) */}
					{showSearch && (
						<div className="flex items-center gap-2 px-3 py-2 border-b bg-muted/20">
							<Search className="h-4 w-4 text-muted-foreground" />
							<Input
								className="flex-1 h-8"
								onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
								onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
									if (e.key === 'Enter') {
										if (searchResults.length > 0) {
											navigateSearch('next');
										}
									} else if (e.key === 'Escape') {
										toggleSearch();
									}
								}}
								placeholder="Search terminal output... (press Enter to jump to next match, Esc to close)"
								ref={searchInputRef}
								value={searchTerm}
							/>
							{searchResults.length > 0 && (
								<>
									<Button
										className="h-6 px-2"
										onClick={() => navigateSearch('prev')}
										size="sm"
										variant="ghost"
									>
										<ChevronUp className="h-3 w-3" />
									</Button>
									<Button
										className="h-6 px-2"
										onClick={() => navigateSearch('next')}
										size="sm"
										variant="ghost"
									>
										<ChevronDown className="h-3 w-3" />
									</Button>
								</>
							)}
							<Button className="h-6 px-2" onClick={toggleSearch} size="sm" variant="ghost">
								<X className="h-3 w-3" />
							</Button>
						</div>
					)}

					{/* Main content area */}
					<div className="flex flex-col flex-1 min-h-0">
						{/* Scrollable terminal output area */}
						<div className="flex-1 min-h-0 overflow-hidden">
							<ScrollArea
								className="h-full p-3 font-mono overflow-auto bg-card"
								ref={expandedScrollAreaRef}
							>
								{renderTerminalContent()}
								<ScrollBar orientation="horizontal" />
								<ScrollBar orientation="vertical" />
							</ScrollArea>
						</div>

						{/* Command input */}
						{renderCommandInput()}
					</div>
				</DialogContent>
			</Dialog>
		</>
	);
}
