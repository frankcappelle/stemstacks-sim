import { Check, Edit3, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { useFilenameEditor } from '@/hooks/useFilenameEditor';

interface EditableFilenameProps {
	filename: string;
	onFilenameChange: (filename: string) => void;
}

export function EditableFilename({ filename, onFilenameChange }: EditableFilenameProps) {
	const {
		isEditing,
		editValue,
		inputRef,
		handleStartEdit,
		handleSave,
		handleCancel,
		handleKeyDown,
		setEditValue,
	} = useFilenameEditor(filename, onFilenameChange);

	return (
		<div className="flex items-center gap-2">
			{isEditing ? (
				<>
					<Input
						className="h-7 px-2 text-sm font-medium bg-transparent border border-border/50 focus:ring-1 focus:ring-purple-500/50 min-w-[150px]"
						onChange={(e) => setEditValue(e.target.value)}
						onKeyDown={handleKeyDown}
						placeholder="Enter filename..."
						ref={inputRef}
						value={editValue}
					/>
					<Button
						className="h-6 w-6 p-0 bg-green-500/20 hover:bg-green-500/30 text-green-600 dark:text-green-400"
						onClick={handleSave}
						size="sm"
						variant="ghost"
					>
						<Check className="h-3 w-3" />
					</Button>
					<Button
						className="h-6 w-6 p-0 bg-red-500/20 hover:bg-red-500/30 text-red-600 dark:text-red-400"
						onClick={handleCancel}
						size="sm"
						variant="ghost"
					>
						<X className="h-3 w-3" />
					</Button>
				</>
			) : (
				<>
					<span className="text-md font-medium text-muted-foreground select-none">{filename}</span>
					<Button
						className="h-6 w-6 p-0 bg-purple-500/20 hover:bg-purple-500/30 text-purple-600 dark:text-purple-400 opacity-60 hover:opacity-100 transition-opacity duration-300"
						onClick={handleStartEdit}
						size="sm"
						title="Edit filename"
						variant="ghost"
					>
						<Edit3 className="h-3 w-3" />
					</Button>
				</>
			)}
		</div>
	);
}
