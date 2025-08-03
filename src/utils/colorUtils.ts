// Color utility for Blockly categories
import { cn } from '@/lib/utils';

export interface ColorCombo {
	bg: string; // Background class for light mode
	bgDark?: string; // Background class for dark mode (optional)
	text: string; // Text color for light mode
	textDark?: string; // Text color for dark mode (optional)
	border?: string; // Border color for light mode
	borderDark?: string; // Border color for dark mode (optional)
	hover?: string; // Hover effect for light mode
	hoverDark?: string; // Hover effect for dark mode (optional)
}

// Color combinations with good contrast
export const getCategoryColorClasses = (color?: string): ColorCombo => {
	// Default/fallback color combo
	const defaultCombo: ColorCombo = {
		bg: 'bg-slate-500',
		bgDark: 'dark:bg-slate-600',
		border: 'border-slate-600',
		borderDark: 'dark:border-slate-700',
		hover: 'hover:bg-slate-600',
		hoverDark: 'dark:hover:bg-slate-700',
		text: 'text-white',
		textDark: 'dark:text-white',
	};

	// If color is undefined or empty, return the default combo
	if (!color) return defaultCombo;

	// Map of color names to tailwind class combinations
	const colorMap: Record<string, ColorCombo> = {
		// Blues
		amber: {
			bg: 'bg-amber-500',
			bgDark: 'dark:bg-amber-600',
			border: 'border-amber-600',
			borderDark: 'dark:border-amber-700',
			hover: 'hover:bg-amber-600',
			hoverDark: 'dark:hover:bg-amber-700',
			text: 'text-gray-900',
			textDark: 'dark:text-white',
		},
		blue: {
			bg: 'bg-blue-600',
			bgDark: 'dark:bg-blue-600',
			border: 'border-blue-700',
			borderDark: 'dark:border-blue-700',
			hover: 'hover:bg-blue-700',
			hoverDark: 'dark:hover:bg-blue-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},
		cyan: {
			bg: 'bg-cyan-500',
			bgDark: 'dark:bg-cyan-500',
			border: 'border-cyan-600',
			borderDark: 'dark:border-cyan-600',
			hover: 'hover:bg-cyan-600',
			hoverDark: 'dark:hover:bg-cyan-600',
			text: 'text-gray-900',
			textDark: 'dark:text-gray-900',
		},

		// Reds
		emerald: {
			bg: 'bg-emerald-500',
			bgDark: 'dark:bg-emerald-600',
			border: 'border-emerald-600',
			borderDark: 'dark:border-emerald-700',
			hover: 'hover:bg-emerald-600',
			hoverDark: 'dark:hover:bg-emerald-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},
		fuchsia: {
			bg: 'bg-fuchsia-500',
			bgDark: 'dark:bg-fuchsia-600',
			border: 'border-fuchsia-600',
			borderDark: 'dark:border-fuchsia-700',
			hover: 'hover:bg-fuchsia-600',
			hoverDark: 'dark:hover:bg-fuchsia-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},

		// Greens
		gray: {
			bg: 'bg-gray-500',
			bgDark: 'dark:bg-gray-600',
			border: 'border-gray-600',
			borderDark: 'dark:border-gray-700',
			hover: 'hover:bg-gray-600',
			hoverDark: 'dark:hover:bg-gray-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},
		green: {
			bg: 'bg-green-500',
			bgDark: 'dark:bg-green-600',
			border: 'border-green-600',
			borderDark: 'dark:border-green-700',
			hover: 'hover:bg-green-600',
			hoverDark: 'dark:hover:bg-green-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},
		indigo: {
			bg: 'bg-indigo-500',
			bgDark: 'dark:bg-indigo-600',
			border: 'border-indigo-600',
			borderDark: 'dark:border-indigo-700',
			hover: 'hover:bg-indigo-600',
			hoverDark: 'dark:hover:bg-indigo-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},

		// Yellows & Oranges
		orange: {
			bg: 'bg-orange-500',
			bgDark: 'dark:bg-orange-600',
			border: 'border-orange-600',
			borderDark: 'dark:border-orange-700',
			hover: 'hover:bg-orange-600',
			hoverDark: 'dark:hover:bg-orange-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},
		pink: {
			bg: 'bg-pink-500',
			bgDark: 'dark:bg-pink-600',
			border: 'border-pink-600',
			borderDark: 'dark:border-pink-700',
			hover: 'hover:bg-pink-600',
			hoverDark: 'dark:hover:bg-pink-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},
		purple: {
			bg: 'bg-purple-500',
			bgDark: 'dark:bg-purple-600',
			border: 'border-purple-600',
			borderDark: 'dark:border-purple-700',
			hover: 'hover:bg-purple-600',
			hoverDark: 'dark:hover:bg-purple-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},

		// Purples
		red: {
			bg: 'bg-red-500',
			bgDark: 'dark:bg-red-600',
			border: 'border-red-600',
			borderDark: 'dark:border-red-700',
			hover: 'hover:bg-red-600',
			hoverDark: 'dark:hover:bg-red-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},
		rose: {
			bg: 'bg-rose-500',
			bgDark: 'dark:bg-rose-600',
			border: 'border-rose-600',
			borderDark: 'dark:border-rose-700',
			hover: 'hover:bg-rose-600',
			hoverDark: 'dark:hover:bg-rose-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},
		sky: {
			bg: 'bg-sky-500',
			bgDark: 'dark:bg-sky-600',
			border: 'border-sky-600',
			borderDark: 'dark:border-sky-700',
			hover: 'hover:bg-sky-600',
			hoverDark: 'dark:hover:bg-sky-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},

		// Pinks
		slate: {
			bg: 'bg-slate-500',
			bgDark: 'dark:bg-slate-600',
			border: 'border-slate-600',
			borderDark: 'dark:border-slate-700',
			hover: 'hover:bg-slate-600',
			hoverDark: 'dark:hover:bg-slate-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},
		teal: {
			bg: 'bg-teal-500',
			bgDark: 'dark:bg-teal-600',
			border: 'border-teal-600',
			borderDark: 'dark:border-teal-700',
			hover: 'hover:bg-teal-600',
			hoverDark: 'dark:hover:bg-teal-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},

		// Neutrals
		violet: {
			bg: 'bg-violet-500',
			bgDark: 'dark:bg-violet-600',
			border: 'border-violet-600',
			borderDark: 'dark:border-violet-700',
			hover: 'hover:bg-violet-600',
			hoverDark: 'dark:hover:bg-violet-700',
			text: 'text-white',
			textDark: 'dark:text-white',
		},
		yellow: {
			bg: 'bg-yellow-400',
			bgDark: 'dark:bg-yellow-500',
			border: 'border-yellow-500',
			borderDark: 'dark:border-yellow-600',
			hover: 'hover:bg-yellow-500',
			hoverDark: 'dark:hover:bg-yellow-600',
			text: 'text-gray-900',
			textDark: 'dark:text-gray-900',
		},
	};

	return colorMap[color.toLowerCase()] || defaultCombo;
};

// Helper functions to get classes from the color combo
export const getButtonClasses = (color?: string): string => {
	const combo = getCategoryColorClasses(color);
	return cn(combo.bg, combo.bgDark, combo.border, combo.borderDark, combo.hover, combo.hoverDark);
};

export const getTextClasses = (color?: string): string => {
	const combo = getCategoryColorClasses(color);
	return cn(combo.text, combo.textDark);
};

// Helper function to get tailwind bg color class from color name (for backward compatibility)
export const getTailwindBgColor = (color?: string): string => {
	return getCategoryColorClasses(color).bg;
};
