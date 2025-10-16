import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Custom hook for managing filename editing functionality
 * @param initialFilename The current filename
 * @param onFilenameChange Callback function to update the filename
 * @returns Object containing state and handlers for filename editing
 */
export function useFilenameEditor(
	initialFilename: string,
	onFilenameChange: (filename: string) => void,
) {
	const [isEditing, setIsEditing] = useState(false);
	const [editValue, setEditValue] = useState(initialFilename);
	const inputRef = useRef<HTMLInputElement>(null);

	// Start editing the filename
	const handleStartEdit = useCallback(() => {
		setEditValue(initialFilename);
		setIsEditing(true);
	}, [initialFilename]);

	// Save the edited filename
	const handleSave = useCallback(() => {
		const trimmedValue = editValue.trim();
		if (trimmedValue && trimmedValue !== initialFilename) {
			onFilenameChange(trimmedValue);
		}
		setIsEditing(false);
	}, [editValue, initialFilename, onFilenameChange]);

	// Cancel editing the filename
	const handleCancel = useCallback(() => {
		setIsEditing(false);
	}, []);

	// Handle keyboard events
	const handleKeyDown = useCallback(
		(e: React.KeyboardEvent) => {
			if (e.key === 'Enter') {
				e.preventDefault();
				handleSave();
			} else if (e.key === 'Escape') {
				e.preventDefault();
				handleCancel();
			}
		},
		[handleSave, handleCancel],
	);

	// Focus input when entering edit mode
	useEffect(() => {
		if (isEditing && inputRef.current) {
			inputRef.current.focus();
			inputRef.current.select();
		}
	}, [isEditing]);

	// Update edit value when initial filename changes (if not in edit mode)
	useEffect(() => {
		if (!isEditing) {
			setEditValue(initialFilename);
		}
	}, [initialFilename, isEditing]);

	return {
		editValue,
		handleCancel,
		handleKeyDown,
		handleSave,
		handleStartEdit,
		inputRef,
		isEditing,
		setEditValue,
	};
}
