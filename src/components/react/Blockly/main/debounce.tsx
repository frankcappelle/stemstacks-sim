export type DebouncedFunc<T extends (...args: any[]) => any> = {
	debouncedFunction: T;
	cancel: () => void;
};

export function debounce<Args extends unknown[]>(func: (...args: Args) => unknown, wait: number) {
	let timeout: number | null = null;

	const debouncedFunction = (...args: Args) => {
		if (timeout !== null) {
			clearTimeout(timeout);
		}
		timeout = window.setTimeout(() => {
			func(...args);
		}, wait);
	};

	const cancel = () => {
		if (timeout !== null) {
			clearTimeout(timeout);
			timeout = null;
		}
	};

	return { cancel, debouncedFunction };
}
