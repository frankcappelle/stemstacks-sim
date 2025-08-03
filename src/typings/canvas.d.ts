declare global {
	namespace ForthCanvas {
		interface CanvasCommand {
			command: string;
			args: any[];
		}

		interface CanvasDisplayProps {
			screenColor?: string;
			commands?: CanvasCommand[];
			className?: string;
		}
	}
}

export {};
