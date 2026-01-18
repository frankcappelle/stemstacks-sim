import { useEffect, useRef, useState } from 'react';

import { loadImages } from '@/utils/imageLoader';

import { drawUtils } from './commands';
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	DIVIDER_HEIGHT,
	PORT_AREA_HEIGHT,
	PORT_POSITIONS,
	PORT_SIZE,
	THEME,
} from './config';

export const CanvasDisplay = ({
	commands = [],
	className = '',
}: ForthCanvas.CanvasDisplayProps) => {
	const bgCanvasRef = useRef<HTMLCanvasElement>(null);
	const fgCanvasRef = useRef<HTMLCanvasElement>(null);
	const [canvasImages, setCanvasImages] = useState<Record<string, { id: string; base64: string }>>(
		{},
	);
	const [portsConfig, setPortsConfig] = useState<Array<string | boolean>>([
		false,
		'blank',
		'blank',
		'blank',
		'blank',
		'blank',
	]);
	const [imagesLoaded, setImagesLoaded] = useState(false);
	const [useImageFallback, setUseImageFallback] = useState(false);

	// Load images when component mounts
	useEffect(() => {
		loadImages()
			.then((images) => {
				setCanvasImages(images as Record<string, { id: string; base64: string }>);
				setImagesLoaded(true);

				// Check if any images failed to load
				const hasFailedImages = Object.values(images).some((img) => img === null);
				setUseImageFallback(hasFailedImages);
			})
			.catch((error) => {
				console.error('Failed to load images:', error);
				setImagesLoaded(true); // Set to true so we render with fallbacks
				setUseImageFallback(true);
			});
	}, []);

	// Process commands to extract port configuration
	useEffect(() => {
		if (commands && commands.length > 0) {
			// Find the configPorts command
			const configPortsCommand = commands.find((cmd) => cmd.command === 'configPorts');
			if (configPortsCommand && Array.isArray(configPortsCommand.args)) {
				setPortsConfig(configPortsCommand.args as string[]);
			}
		}
	}, [commands]);

	// Function to execute canvas commands
	const executeCommands = (
		ctx: CanvasRenderingContext2D,
		commandList: ForthCanvas.CanvasCommand[],
	) => {
		// Skip the configPorts command as we handle it separately
		const drawingCommands = commandList.filter((cmd) => cmd.command !== 'configPorts');

		if (drawingCommands.length === 0) return;

		// Execute each command
		drawingCommands.forEach((cmd) => {
			if (typeof ctx[cmd.command as keyof CanvasRenderingContext2D] === 'function') {
				try {
					(ctx[cmd.command as keyof CanvasRenderingContext2D] as (...args: any[]) => void)(
						...cmd.args,
					);
				} catch (error) {
					console.warn(`Error executing command ${cmd.command}:`, error);
				}
			} else if (isCustomCommand(cmd.command)) {
				executeCustomCommand(ctx, cmd);
			} else if (isPropertyCommand(cmd.command)) {
				executePropertyCommand(ctx, cmd);
			} else {
				console.warn(`Unknown canvas command: ${cmd.command}`);
			}
		});
	};

	// Handle actual canvas drawing
	// biome-ignore lint/correctness/useExhaustiveDependencies(drawPorts): suppress dependency drawPorts
	// biome-ignore lint/correctness/useExhaustiveDependencies(executeCommands): suppress dependency executeCommands
	useEffect(() => {
		if (!imagesLoaded) return;

		const setupCanvas = (canvas: HTMLCanvasElement) => {
			canvas.width = CANVAS_WIDTH;
			canvas.height = CANVAS_HEIGHT;

			// Enable text anti-aliasing for better readability
			const ctx = canvas.getContext('2d', {
				alpha: true,
				desynchronized: false,
			});
			if (ctx) {
				// @ts-ignore - Applying text rendering quality settings
				ctx.textRendering = 'optimizeLegibility';
				// @ts-ignore
				ctx.fontKerning = 'normal';
			}
			return ctx;
		};

		// Initialize foreground canvas (screen)
		const fgCtx = fgCanvasRef.current && setupCanvas(fgCanvasRef.current);
		if (fgCtx) {
			// Clear canvas
			fgCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

			fgCtx.fillStyle = THEME.colors.screen;
			fgCtx.fillRect(
				0,
				PORT_AREA_HEIGHT + DIVIDER_HEIGHT,
				CANVAS_WIDTH,
				CANVAS_HEIGHT - PORT_AREA_HEIGHT - DIVIDER_HEIGHT,
			);

			// Draw port images at the top area
			const showGadget = portsConfig[0] === 'true';
			const onlyPortsConfig = portsConfig.slice(1) as Array<string>;
			drawPorts(fgCtx, onlyPortsConfig, showGadget);

			// Execute drawing commands (on the main area)
			fgCtx.save();
			// Translate context to main canvas area
			fgCtx.translate(0, PORT_AREA_HEIGHT + DIVIDER_HEIGHT);
			executeCommands(fgCtx, commands);
			fgCtx.restore();
		}
	}, [commands, imagesLoaded, portsConfig]);

	// Function to draw ports with fallbacks
	const drawPorts = (
		ctx: CanvasRenderingContext2D,
		portConfig: Array<string>,
		showGadget: boolean,
	) => {
		portConfig.forEach((portType, index) => {
			const portNumber = index + 1;
			const position = PORT_POSITIONS[portNumber as keyof typeof PORT_POSITIONS];

			// Helper function to draw a port at specified position
			const drawPortAt = (x: number, y: number, width: number, height: number) => {
				if (useImageFallback || !canvasImages[portType]) {
					// Use fallback when image is not available
					drawUtils.drawFallbackPort(ctx, x, y);
					return;
				}
				const image = canvasImages[portType];
				if (!image) return;

				const img = new Image();
				img.src = image.base64;

				// Margin for visual separation (1px border)
				const margin = 1;
				const innerWidth = width - margin * 2;
				const innerHeight = height - margin * 2;
				const destX = x - width / 2 + margin;
				const destY = y - height + margin;

				ctx.drawImage(
					img,
					0,
					0,
					img.naturalWidth,
					img.naturalHeight,
					destX,
					destY,
					innerWidth,
					innerHeight,
				);
			};

			// Draw preview port if gadget is shown
			if (showGadget) {
				drawPortAt(position.x, position.y, PORT_SIZE.width, PORT_SIZE.height);
			}
		});
	};

	// Check if a command is a custom command
	const isCustomCommand = (command: string): boolean => {
		const customCommands = [
			'drawButton',
			'drawSlider',
			'drawLight',
			'drawMotor',
			'drawCanvasImage',
			'drawAnalogMeter',
		];
		return customCommands.includes(command);
	};

	// Check if a command is a property-setting command
	const isPropertyCommand = (command: string): boolean => {
		const propertyCommands = [
			'setFillStyle',
			'setFont',
			'setTextAlign',
			'setTextBaseline',
			'setLineWidth',
			'setLineCap',
			'setStrokeStyle',
			'setShadowColor',
			'setShadowBlur',
			'setShadowOffsetX',
			'setShadowOffsetY',
		];
		return propertyCommands.includes(command);
	};

	// Execute property-setting commands
	const executePropertyCommand = (
		ctx: CanvasRenderingContext2D,
		cmd: ForthCanvas.CanvasCommand,
	) => {
		// Strip 'set' prefix and convert first character to lowercase to get the actual property name
		const propertyName = cmd.command.substring(3, 4).toLowerCase() + cmd.command.substring(4);

		try {
			// Set the property value directly
			(ctx as any)[propertyName] = cmd.args[0];
		} catch (error) {
			console.warn(`Error setting property ${propertyName}:`, error);
		}
	};

	// Execute custom commands
	const executeCustomCommand = (ctx: CanvasRenderingContext2D, cmd: ForthCanvas.CanvasCommand) => {
		switch (cmd.command) {
			case 'drawButton':
				drawUtils.drawButton(ctx, ...(cmd.args as [number, number, number, boolean]));
				break;
			case 'drawSlider':
				drawUtils.drawSlider(ctx, ...(cmd.args as [number, number, number, number, number]));
				break;
			case 'drawLight':
				drawUtils.drawLight(ctx, ...(cmd.args as [number, number, number, number]));
				break;
			case 'drawMotor':
				drawUtils.drawMotor(ctx, ...(cmd.args as [number, number, number, number]));
				break;
			case 'drawText':
				drawUtils.drawText(ctx, ...(cmd.args as [string, number, number]));
				break;
			case 'drawString':
				drawUtils.drawString(ctx, ...(cmd.args as []));
				break;
			case 'drawAnalogMeter':
				drawUtils.drawAnalogMeter(
					ctx,
					...(cmd.args as [
						string,
						number,
						number,
						number,
						number,
						number,
						number,
						string,
						string,
						string,
						string,
						string,
						string,
					]),
				);
				break;
			case 'drawCanvasImage': {
				const [imageId, imgX, imgY, imgWidth, imgHeight] = cmd.args as [
					string,
					number,
					number,
					number,
					number,
				];
				const image = canvasImages[imageId];
				if (image) {
					drawUtils.drawImage(ctx, image, imgX, imgY, imgWidth, imgHeight);
				} else {
					console.warn(`Image ${imageId} not found`);
				}
				break;
			}
			default:
				console.warn(`Unhandled custom command: ${cmd.command}`);
		}
	};

	return (
		<div
			className={`relative w-full max-w-[320px] aspect-square shadow-lg rounded overflow-hidden ${className}`}
		>
			<canvas
				className="absolute inset-0 rounded w-full h-full"
				height={CANVAS_HEIGHT}
				ref={bgCanvasRef}
				style={{ zIndex: 0 }}
				width={CANVAS_WIDTH}
			/>
			<canvas
				className="absolute rounded w-full h-full"
				height={CANVAS_HEIGHT}
				ref={fgCanvasRef}
				style={{
					left: '0px',
					top: '0px',
					zIndex: 1,
				}}
				width={CANVAS_WIDTH}
			/>
		</div>
	);
};
