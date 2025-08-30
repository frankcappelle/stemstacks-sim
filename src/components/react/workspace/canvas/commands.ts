import { THEME } from './config';

// Custom drawing functions for interactive elements
export const drawUtils = {
	// Draw a button with proper styling and shadow
	drawButton: (
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		radius: number,
		state: boolean,
	) => {
		// Drop shadow
		ctx.shadowColor = 'rgba(0,0,0,0.3)';
		ctx.shadowBlur = 5;
		ctx.shadowOffsetY = 2;

		// Button base
		ctx.beginPath();
		ctx.arc(x, y, radius, 0, Math.PI * 2);
		const gradient = ctx.createRadialGradient(x, y - radius * 0.3, 0, x, y, radius);

		if (state) {
			gradient.addColorStop(0, '#F87171'); // red-400
			gradient.addColorStop(1, THEME.colors.buttonActive);
		} else {
			gradient.addColorStop(0, '#F9FAFB'); // gray-50
			gradient.addColorStop(1, THEME.colors.buttonInactive);
		}

		ctx.fillStyle = gradient;
		ctx.fill();

		// Button outline
		ctx.shadowColor = 'transparent';
		ctx.strokeStyle = state ? '#991B1B' : '#9CA3AF'; // red-800 or gray-400
		ctx.lineWidth = 2;
		ctx.stroke();

		// Reset shadow
		ctx.shadowColor = 'transparent';
		ctx.shadowBlur = 0;
		ctx.shadowOffsetY = 0;
	},

	// Draw a slider with modern styling
	drawFallbackPort: (ctx: CanvasRenderingContext2D, x: number, y: number) => {
		// Port base with gradient for 3D effect
		const gradient = ctx.createLinearGradient(x - 25, y - 35, x + 25, y + 35);
		gradient.addColorStop(0, '#DC2626'); // red-600
		gradient.addColorStop(1, THEME.portFallbacks.base);

		ctx.fillStyle = gradient;
		ctx.beginPath();
		ctx.roundRect(x - 25, y - 35, 50, 70, 5);
		ctx.fill();

		// Black lines at the top (connections) with improved spacing
		ctx.fillStyle = THEME.portFallbacks.connector;
		for (let i = 0; i < 7; i++) {
			ctx.beginPath();
			ctx.roundRect(x - 21 + i * 7, y - 35, 4, 15, 1);
			ctx.fill();
		}

		// Black rectangle at bottom (connector) with rounded corners
		ctx.beginPath();
		ctx.roundRect(x - 10, y + 20, 20, 15, 2);
		ctx.fill();

		// Add highlight to make it look more 3D
		ctx.strokeStyle = 'rgba(255,255,255,0.3)';
		ctx.lineWidth = 1;
		ctx.beginPath();
		ctx.moveTo(x - 24, y - 34);
		ctx.lineTo(x + 24, y - 34);
		ctx.stroke();
	},

	// Draw a light with glow effect
	drawImage: (
		ctx: CanvasRenderingContext2D,
		image: { id: string; base64: string },
		x: number,
		y: number,
		width: number,
		height: number,
	) => {
		const img = new Image();
		img.src = image.base64;
		ctx.drawImage(img, x, y, width, height);
	},

	// Draw a motor with better visual representation
	drawLight: (
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		radius: number,
		brightness: number,
	) => {
		// Outer glow
		if (brightness > 0) {
			ctx.beginPath();
			ctx.arc(x, y, radius * 1.5, 0, Math.PI * 2);
			const outerGlow = ctx.createRadialGradient(x, y, 0, x, y, radius * 1.5);
			outerGlow.addColorStop(0, `rgba(251, 191, 36, ${brightness / 200})`); // amber-400
			outerGlow.addColorStop(1, 'rgba(251, 191, 36, 0)'); // amber-400 transparent

			ctx.fillStyle = outerGlow;
			ctx.fill();
		}

		// Light fixture base
		ctx.beginPath();
		ctx.arc(x, y, radius * 0.8, 0, Math.PI * 2);
		ctx.fillStyle = brightness > 0 ? '#FCD34D' : '#D1D5DB'; // amber-300 or gray-300
		ctx.fill();

		// Light inner glow
		ctx.beginPath();
		ctx.arc(x, y, radius * 0.8, 0, Math.PI * 2);
		const innerGlow = ctx.createRadialGradient(x, y, 0, x, y, radius * 0.8);

		if (brightness > 0) {
			innerGlow.addColorStop(0, `rgba(251, 191, 36, ${brightness / 100})`); // amber-400
			innerGlow.addColorStop(1, `rgba(217, 119, 6, ${brightness / 150})`); // amber-600
		} else {
			innerGlow.addColorStop(0, '#E5E7EB'); // gray-200
			innerGlow.addColorStop(1, '#D1D5DB'); // gray-300
		}

		ctx.fillStyle = innerGlow;
		ctx.fill();

		// Fixture rim
		ctx.beginPath();
		ctx.arc(x, y, radius * 0.8, 0, Math.PI * 2);
		ctx.strokeStyle = brightness > 0 ? '#B45309' : '#9CA3AF'; // amber-700 or gray-400
		ctx.lineWidth = 2;
		ctx.stroke();
	},

	// Draw an analog meter with customizable styling
	drawMeter: (
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		size: number,
		meterImage?: HTMLImageElement | null,
	) => {
		// Use provided meter image if available
		const width = 160 * size;
		const height = 80 * size;

		if (meterImage) {
			ctx.drawImage(meterImage, x, y, width, height);
		}
	},

	// Draw fallback port representation with improved styling
	drawMotor: (
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		radius: number,
		speed: number,
	) => {
		// Motor base with gradient
		ctx.beginPath();
		ctx.arc(x, y, radius, 0, Math.PI * 2);
		const baseGradient = ctx.createRadialGradient(
			x - radius * 0.3,
			y - radius * 0.3,
			0,
			x,
			y,
			radius,
		);
		baseGradient.addColorStop(0, '#6B7280'); // gray-500
		baseGradient.addColorStop(1, THEME.colors.motorBase);
		ctx.fillStyle = baseGradient;
		ctx.fill();

		ctx.strokeStyle = '#1F2937'; // gray-800
		ctx.lineWidth = 2;
		ctx.stroke();

		// Draw motor shaft with metallic effect
		ctx.beginPath();
		ctx.arc(x, y, radius * 0.4, 0, Math.PI * 2);
		const shaftGradient = ctx.createLinearGradient(
			x - radius * 0.4,
			y - radius * 0.4,
			x + radius * 0.4,
			y + radius * 0.4,
		);
		shaftGradient.addColorStop(0, '#D1D5DB'); // gray-300
		shaftGradient.addColorStop(0.5, '#6B7280'); // gray-500
		shaftGradient.addColorStop(1, '#9CA3AF'); // gray-400
		ctx.fillStyle = shaftGradient;
		ctx.fill();

		// Draw motor blades with speed indication
		const bladeCount = 3;
		const bladeLength = radius * 0.8;
		const bladeWidth = 5;

		for (let i = 0; i < bladeCount; i++) {
			const angle = (i * 2 * Math.PI) / bladeCount + ((speed / 100) * Math.PI) / 2;

			ctx.beginPath();
			// Draw blades as rounded rectangles instead of lines for better visualization
			const x1 = x + Math.cos(angle) * radius * 0.4;
			const y1 = y + Math.sin(angle) * radius * 0.4;
			const x2 = x + Math.cos(angle) * bladeLength;
			const y2 = y + Math.sin(angle) * bladeLength;

			ctx.lineWidth = bladeWidth;
			ctx.lineCap = 'round';
			ctx.beginPath();
			ctx.moveTo(x1, y1);
			ctx.lineTo(x2, y2);

			// Blade gradient
			const bladeGradient = ctx.createLinearGradient(x1, y1, x2, y2);
			bladeGradient.addColorStop(0, '#9CA3AF'); // gray-400
			bladeGradient.addColorStop(1, '#F3F4F6'); // gray-100

			ctx.strokeStyle = bladeGradient;
			ctx.stroke();
		}

		// Motor center cap
		ctx.beginPath();
		ctx.arc(x, y, radius * 0.2, 0, Math.PI * 2);
		ctx.fillStyle = '#1F2937'; // gray-800
		ctx.fill();
	},
	// Draw text with background for better visibility
	drawSlider: (
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		width: number,
		height: number,
		value: number,
	) => {
		// Draw slider track with rounded corners
		ctx.beginPath();
		const radius = height / 2;
		ctx.roundRect(x, y, width, height, radius);
		ctx.fillStyle = '#44FF55';
		ctx.fill();

		// Fill in the active part of the slider
		const fillWidth = (width * value) / 100;
		if (fillWidth > 0) {
			ctx.beginPath();
			ctx.roundRect(x, y, fillWidth, height, radius);
			const gradient = ctx.createLinearGradient(x, y, x + fillWidth, y);
			gradient.addColorStop(0, '#F87171'); // red-400
			gradient.addColorStop(1, THEME.colors.sliderHandle);
			ctx.fillStyle = gradient;
			ctx.fill();
		}

		// Draw slider handle
		const handlePos = x + (width * value) / 100;

		// Handle shadow
		ctx.shadowColor = 'rgba(0,0,0,0.3)';
		ctx.shadowBlur = 5;
		ctx.shadowOffsetY = 2;

		ctx.beginPath();
		ctx.arc(handlePos + 10, y + height / 2, height * 0.5, 0, Math.PI * 2);
		const handleGradient = ctx.createRadialGradient(
			handlePos,
			y + height / 2 - 3,
			0,
			handlePos,
			y + height / 2,
			height * 0.8,
		);
		handleGradient.addColorStop(0, '#FFFFFF');
		handleGradient.addColorStop(1, '#0000FF');
		ctx.fillStyle = handleGradient;
		ctx.fill();

		// Handle border
		ctx.shadowColor = 'transparent';
		ctx.strokeStyle = '#991B1B'; // red-800
		ctx.lineWidth = 1.5;
		ctx.stroke();
	},
	drawString: (ctx: CanvasRenderingContext2D) => {
		ctx.fillStyle = 'blue'; // Set fill color
		ctx.fillText('Hello, Canvas!', 10, 50); // Draw filled text at (10, 50)
		ctx.strokeStyle = 'red'; // Set stroke color
		ctx.lineWidth = 2; // Set stroke width
		ctx.strokeText('Hello, Canvas!', 10, 80); // Draw stroked text at (10, 80)
	},

	// Draw an image
	drawText: (
		ctx: CanvasRenderingContext2D,
		text: string,
		x: number,
		y: number,
		options: {
			fontSize?: number;
			fontFamily?: string;
			textColor?: string;
			bgColor?: string;
			padding?: number;
			borderRadius?: number;
			fontWeight?: 'bold' | 'normal';
		} = {},
	) => {
		const {
			fontSize = 10,
			fontFamily = 'Arial, sans-serif',
			textColor = THEME.text.primary,
			bgColor = 'rgba(255, 255, 255, 0.8)',
			padding = 4,
			borderRadius = 3,
			fontWeight = 'normal',
		} = options;

		// Set font weight
		ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';

		// Measure text width
		const metrics = ctx.measureText(text);
		const textWidth = metrics.width;

		// Draw background
		ctx.beginPath();
		ctx.roundRect(
			x - textWidth / 2 - padding,
			y - fontSize / 2 - padding,
			textWidth + padding * 2,
			fontSize + padding * 2,
			borderRadius,
		);
		ctx.fillStyle = bgColor;
		ctx.fill();

		// Draw text
		ctx.fillStyle = textColor;
		ctx.fillText(text, x, y);
	},
};
