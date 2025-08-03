import { useState } from 'react';

import { ClipboardCheck, Copy } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface CodeDisplayProps {
	code: string;
	title: string;
}

export const CodeDisplay = ({ code, title }: CodeDisplayProps) => {
	const [isCopied, setIsCopied] = useState(false);

	const handleCopy = async () => {
		await navigator.clipboard.writeText(code);
		setIsCopied(true);
		setTimeout(() => setIsCopied(false), 2000);
	};

	return (
		<div className="rounded-xl border bg-card shadow-sm h-full flex flex-col transition-all duration-300 hover:shadow-md">
			<div className="flex items-center justify-between border-b px-2 py-1 bg-muted/30">
				<h3 className="text-lg font-medium">{title}</h3>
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
			<ScrollArea className="h-full w-full overflow-auto rounded-lg bg-muted/30 p-3 text-sm font-mono whitespace-break-spaces">
				{code}
			</ScrollArea>
		</div>
	);
};
