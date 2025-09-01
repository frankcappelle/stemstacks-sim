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

		// Initialize background canvas (device frame)
		const bgCtx = bgCanvasRef.current && setupCanvas(bgCanvasRef.current);
		if (bgCtx) {
			// Create a gradient background for the frame
			//const frameGradient = bgCtx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
			//frameGradient.addColorStop(0, '#1F2937'); // gray-800
			//frameGradient.addColorStop(1, THEME.colors.background);
			//bgCtx.fillStyle = frameGradient;
			//bgCtx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
			// Draw device frame with slight inner shadow
			//bgCtx.strokeStyle = THEME.colors.frameStroke;
			//bgCtx.lineWidth = 4;
			//bgCtx.lineJoin = 'round';
			// Add subtle shadow to the stroke
			//bgCtx.shadowColor = 'rgba(0,0,0,0.5)';
			//bgCtx.shadowBlur = 10;
			//bgCtx.shadowOffsetY = 2;
			//bgCtx.beginPath();
			//bgCtx.roundRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT, 15);
			//bgCtx.stroke();
			// Reset shadow for inner elements
			//bgCtx.shadowColor = 'transparent';
			//bgCtx.shadowBlur = 0;
			//bgCtx.shadowOffsetY = 0;
			// Add device details - power indicator light
			//bgCtx.beginPath();
			//bgCtx.arc(CANVAS_WIDTH - 25, 25, 3, 0, Math.PI * 2);
			//bgCtx.fillStyle = '#10B981'; // emerald-500
			//bgCtx.fill();
			// Add device details - subtle branding/logo
			//bgCtx.fillStyle = 'rgba(255,255,255,0.3)';
			//bgCtx.font = 'bold 9px Arial, sans-serif';
			//bgCtx.textAlign = 'right';
			//bgCtx.fillText('STEM·CONTROLLER', CANVAS_WIDTH - 20, CANVAS_HEIGHT - 15);
		}

		// Initialize foreground canvas (screen)
		const fgCtx = fgCanvasRef.current && setupCanvas(fgCanvasRef.current);
		if (fgCtx) {
			// Clear canvas
			fgCtx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

			// Draw port area with subtle gradient
			//const portAreaGradient = fgCtx.createLinearGradient(0, 0, 0, PORT_AREA_HEIGHT);
			//portAreaGradient.addColorStop(0, THEME.colors.background); // white
			//portAreaGradient.addColorStop(1, THEME.colors.background);

			//fgCtx.fillStyle = portAreaGradient;
			//fgCtx.fillRect(0, 0, CANVAS_WIDTH, PORT_AREA_HEIGHT);

			// Draw divider line with subtle shadow effect
			//fgCtx.fillStyle = THEME.colors.divider;
			//fgCtx.fillRect(0, PORT_AREA_HEIGHT, CANVAS_WIDTH, DIVIDER_HEIGHT);

			// Add subtle shadow under the divider
			//fgCtx.fillStyle = 'rgba(0,0,0,0.1)';
			//fgCtx.fillRect(0, PORT_AREA_HEIGHT + DIVIDER_HEIGHT, CANVAS_WIDTH, 2);

			// Fill main area with plain blue color instead of gradient
			// Use #0000ff as requested, ignoring screenColor parameter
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

			// Set preview distance for gadget display
			const previewDistance = showGadget ? 64 : 0;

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

				// Draw image with appropriate cropping based on port type
				if (y > position.y) {
					// For non-empty port types in preview (gadget) mode
					// Crop the top portion of the image
					ctx.drawImage(
						img,
						0,
						26, // Source x, y - start 30px from the top
						64,
						64, // Source dimensions - use 60x60 portion
						x - width / 2,
						y - height,
						width,
						height,
					);
				} else {
					// Standard drawing for main port or empty port type
					ctx.drawImage(img, x - width / 2, y - height / 2, width, height);
				}
			};

			// Draw main port
			//drawPortAt(position.x, position.y - 13, PORT_SIZE.width, PORT_SIZE.height + 28);

			// Draw preview port if gadget is shown
			if (showGadget) {
				drawPortAt(position.x, position.y + previewDistance, PORT_SIZE.width, PORT_SIZE.height);
			}

			// Draw port label with background for better visibility
			/* 			drawUtils.drawText(ctx, `PORT: ${portNumber}`, position.x, position.y + PORT_LABEL_OFFSET, {
				bgColor: 'rgba(255, 255, 255, 0.85)',
				borderRadius: 3,
				fontFamily: 'Arial, sans-serif',
				fontSize: 12,
				fontWeight: 'bold',
				padding: 1,
				textColor: THEME.text.primary,
			}); */
		});
	};

	// Check if a command is a custom command
	const isCustomCommand = (command: string): boolean => {
		const customCommands = [
			'drawButton',
			'drawSlider',
			'drawLight',
			'drawMotor',
			'drawMeter',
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
		<div className={`relative w-[320px] h-[320px] shadow-lg rounded overflow-hidden ${className}`}>
			<canvas
				className="absolute inset-0 rounded"
				height={CANVAS_HEIGHT}
				ref={bgCanvasRef}
				style={{ zIndex: 0 }}
				width={CANVAS_WIDTH}
			/>
			<canvas
				className="absolute rounded"
				height={CANVAS_HEIGHT}
				ref={fgCanvasRef}
				style={{
					height: '320px',
					left: '0px',
					top: '0px',
					width: '320px',
					zIndex: 1,
				}}
				width={CANVAS_WIDTH}
			/>
		</div>
	);
};
