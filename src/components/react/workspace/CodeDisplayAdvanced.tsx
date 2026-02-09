import { useEffect, useState } from 'react';

import { ClipboardCheck, Copy, Download } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

import { ForthHighlighter } from '../utils/ForthHighlighter';

interface CodeDisplayAdvancedProps {
	code: string;
	title: string;
	onCodeChange?: (code: string) => void;
	editable?: boolean;
	onFetchCode?: () => void;
}

export const CodeDisplayAdvanced = ({
	code,
	title,
	onCodeChange,
	editable = false,
	onFetchCode,
}: CodeDisplayAdvancedProps) => {
	const [isCopied, setIsCopied] = useState(false);
	const [localCode, setLocalCode] = useState(code);

	// Update local code when prop changes
	useEffect(() => {
		setLocalCode(code);
	}, [code]);

	const handleCopy = async () => {
		await navigator.clipboard.writeText(localCode);
		setIsCopied(true);
		setTimeout(() => setIsCopied(false), 2000);
	};

	const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		const newCode = e.target.value;
		setLocalCode(newCode);
		if (onCodeChange) {
			onCodeChange(newCode);
		}
	};

	return (
		<div className="rounded-xl border bg-card shadow-sm h-full flex flex-col transition-all duration-300 hover:shadow-md">
			<div className="flex items-center justify-between border-b px-2 py-1 bg-muted/30">
				<h3 className="text-lg font-medium">{title}</h3>
				<div className="flex items-center gap-2">
					{editable && onFetchCode && (
						<TooltipProvider>
							<Tooltip>
								<TooltipTrigger asChild>
									<Button
										className="h-8 gap-1.5 text-xs hover:bg-primary/10 transition-all duration-300"
										onClick={onFetchCode}
										size="sm"
										variant="ghost"
									>
										<Download className="h-4 w-4 text-blue-500" />
									</Button>
								</TooltipTrigger>
								<TooltipContent>
									<p>Fetch current Forth code</p>
								</TooltipContent>
							</Tooltip>
						</TooltipProvider>
					)}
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
			</div>
			{editable ? (
				<div className="flex-1 relative">
					<Textarea
						className="font-mono text-sm h-full w-full resize-none bg-transparent border-none focus-visible:ring-0 overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-muted-foreground/20 hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/30 max-h-[300px] min-h-[200px]"
						onChange={handleCodeChange}
						spellCheck={false}
						value={localCode}
					/>
				</div>
			) : (
				<ScrollArea className="h-full w-full overflow-auto rounded-lg bg-muted/30 p-3">
					<pre className="text-sm font-mono whitespace-break-spaces overflow-x-auto">
						<ForthHighlighter code={localCode} />
					</pre>
				</ScrollArea>
			)}
		</div>
	);
};
