import { useEffect, useState } from 'react';

import { ClipboardCheck, Copy, Download } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface CodeDisplayProps {
	code: string;
	title?: string;
}

export const CodeDisplay = ({ code, title }: CodeDisplayProps) => {
	const [isCopied, setIsCopied] = useState(false);
	const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

	// Close context menu on any click
	// Close context menu on any click
	useEffect(() => {
		const handleClick = () => setContextMenu(null);
		document.addEventListener('click', handleClick);
		return () => document.removeEventListener('click', handleClick);
	}, []);

	// Simple Forth formatter
	const formatForth = (inputCode: string) => {
		if (!inputCode) return '';

		// 1. Collapse all whitespace to single spaces to start fresh
		let formatted = inputCode.replace(/\s+/g, ' ').trim();

		// 2. Handle main definitions borders
		formatted = formatted
			// Add double newline before colon definitions (start of new word)
			.replace(/: /g, '\n: ')
			// Add newline before semicolon (end of word)
			.replace(/ ;/g, '\n;')
			// Add double newline after semicolon to separate definitions
			.replace(/; /g, ';\n\n');

		// 3. Handle Control Structures (indentation)
		formatted = formatted
			// Loops: begin ... again/until/repeat
			.replace(/ begin /gi, '\n  begin\n    ')
			.replace(/ again /gi, '\n  again')
			.replace(/ until /gi, '\n  until')
			.replace(/ repeat /gi, '\n  repeat')
			.replace(/ while /gi, '\n    while') // 'while' often stays with the loop body

			// Conditionals: key? if ... then
			// We try to keep simple ifs on one line, but maybe break 'if' if it's long?
			// For now let's just break BEFORE 'KEY?' common pattern
			.replace(/ KEY\? /g, '\n    KEY? ')

			// Delays: usually nice to break line after a delay
			.replace(/ ms /g, ' ms\n    ');

		// 4. Cleanup
		// Fix potential double newlines or weird spacing introduced
		formatted = formatted.replace(/\n\s+\n/g, '\n');

		return formatted.trim();
	};

	const formattedCode = formatForth(code);

	const handleCopy = async () => {
		await navigator.clipboard.writeText(formattedCode);
		setIsCopied(true);
		setTimeout(() => setIsCopied(false), 2000);
	};

	const handleContextMenu = (e: React.MouseEvent) => {
		e.preventDefault();
		setContextMenu({ x: e.clientX, y: e.clientY });
	};

	const handleSaveToFile = () => {
		let cleanTitle = title || `Forth Code`;

		// Remove file extension
		cleanTitle = cleanTitle.replace(/\.[^/.]+$/, '');

		// Remove "block-forth-" prefix
		cleanTitle = cleanTitle.replace(/^block-forth-/, '');

		// Remove timestamp suffix (e.g. -2026-01-11-14-23-45)
		cleanTitle = cleanTitle.replace(/-\d{4}-\d{2}-\d{2}-\d{2}-\d{2}-\d{2}$/, '');

		// Format: Replace hyphens with spaces and Capitalize Words
		cleanTitle = cleanTitle
			.split('-')
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(' ');

		// Prompt user for title
		const finalTitle = window.prompt('Enter Gadget Title:', cleanTitle);
		if (finalTitle === null) return; // User cancelled

		// Create filename from title (sanitize: lowercase, replace spaces with hyphens, remove non-alphanumeric)
		const safeFilename = finalTitle
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-+|-+$/g, '');

		const finalFilename = `block-forth-${safeFilename}.md`;

		const fileContent = `---\ntitle: ${finalTitle}\n---\n\n${code}`;
		const blob = new Blob([fileContent], { type: 'text/markdown' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = finalFilename;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};

	return (
		<div
			aria-label="Code Display"
			className="border bg-card shadow-sm h-full flex flex-col transition-all duration-300 hover:shadow-md relative"
			onContextMenu={handleContextMenu}
			role="region"
		>
			<ScrollArea className="h-full w-full overflow-auto rounded-lg bg-muted/30 p-3 text-sm font-mono whitespace-break-spaces">
				<div className="absolute bottom-0 right-0 p-3 z-10">
					<Button
						className="h-8 gap-1.5 text-xs hover:bg-primary/10 transition-all duration-300"
						onClick={handleCopy}
						size="sm"
						variant="ghost"
					>
						{isCopied ? (
							<>
								<ClipboardCheck className="h-4 w-4 text-green-500" />
								<span className="font-medium">Copied!</span>
							</>
						) : (
							<>
								<Copy className="h-4 w-4" />
								<span className="font-medium">Copy</span>
							</>
						)}
					</Button>
				</div>
				{formattedCode}
			</ScrollArea>

			{contextMenu && (
				<div
					className="fixed z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in-80 zoom-in-95"
					style={{ left: contextMenu.x, top: contextMenu.y }}
				>
					<button
						className="relative flex w-full cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
						onClick={handleSaveToFile}
						type="button"
					>
						<Download className="mr-2 h-4 w-4" />
						<span>Save to Forth File</span>
					</button>
				</div>
			)}
		</div>
	);
};
