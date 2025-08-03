import { CheckCircle } from 'lucide-react';

interface SaveIndicatorProps {
	isVisible: boolean;
}

export const SaveIndicator = ({ isVisible }: SaveIndicatorProps) => {
	if (!isVisible) return null;

	return (
		<div className="fixed bottom-4 right-4 flex items-center gap-2 rounded-md bg-green-100 dark:bg-green-900 px-3 py-2 text-sm text-green-800 dark:text-green-100 shadow-md transition-opacity duration-300 z-50">
			<CheckCircle className="h-4 w-4" />
			<span>Saved to browser storage</span>
		</div>
	);
};
