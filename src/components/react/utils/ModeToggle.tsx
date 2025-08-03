import { useEffect, useState } from 'react';

import { Moon, Sun } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
export function ModeToggle() {
	// SSR Mode Toggle

	// function setTheme(theme: "light" | "dark" | "system") {
	//   changeTheme(theme);
	//   saveTheme(theme);
	// }

	// function changeTheme(selectedTheme: "light" | "dark" | "system") {
	//   document.documentElement.setAttribute("data-theme", selectedTheme);
	//   // Add to local storage as optional
	// }

	// function saveTheme(selectedTheme: "light" | "dark" | "system") {
	//   const d = new Date();
	//   d.setTime(d.getTime() + 365 * 86400000);
	//   document.cookie = `theme=${selectedTheme};expires=${d.toUTCString()};path=/;SameSite=Lax`;
	// }

	// Client Mode Toggle
	const [theme, setThemeState] = useState<'theme-light' | 'dark' | 'system'>('theme-light');

	useEffect(() => {
		const isDarkMode = document.documentElement.classList.contains('dark');
		setThemeState(isDarkMode ? 'dark' : 'theme-light');
	}, []);

	useEffect(() => {
		const isDark =
			theme === 'dark' ||
			(theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
		document.documentElement.classList[isDark ? 'add' : 'remove']('dark');
	}, [theme]);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button size="icon" variant="outline">
					<Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
					<Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
					<span className="sr-only">Toggle theme</span>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuItem onClick={() => setThemeState('theme-light')}>Light</DropdownMenuItem>
				<DropdownMenuItem onClick={() => setThemeState('dark')}>Dark</DropdownMenuItem>
				<DropdownMenuItem onClick={() => setThemeState('system')}>System</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
