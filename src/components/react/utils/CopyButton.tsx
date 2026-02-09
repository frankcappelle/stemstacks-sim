import { useState } from 'react';

import { ClipboardCheck, Copy } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface CopyButtonProps {
	code: string;
}

export const CopyButton = ({ code }: CopyButtonProps) => {
	const [isCopied, setIsCopied] = useState(false);

	const handleCopy = async () => {
		await navigator.clipboard.writeText(code);
		setIsCopied(true);
		setTimeout(() => setIsCopied(false), 2000);
	};

	return (
		<TooltipProvider>
			<Tooltip>
				<TooltipTrigger asChild>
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
				</TooltipTrigger>
				<TooltipContent>
					<p>Copy code to clipboard</p>
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
};
