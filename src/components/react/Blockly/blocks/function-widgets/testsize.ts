function resizeText(
	ctx: CanvasRenderingContext2D,
	text: string,
	maxWidth: number,
	initialFontSize: number,
	fontFamily: string = 'Arial',
): number {
	let fontSize = initialFontSize;

	ctx.font = `${fontSize}px ${fontFamily}`;
	let textWidth = ctx.measureText(text).width;

	while (textWidth > maxWidth && fontSize > 1) {
		fontSize--;
		ctx.font = `${fontSize}px ${fontFamily}`;
		textWidth = ctx.measureText(text).width;
	}
	return fontSize;
}

const canvas = document.getElementById('myCanvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;

const maxWidth = 200;
const initialFontSize = 40;
const text = 'This is some text that might be too long for the canvas.';

const fontSize = resizeText(ctx, text, maxWidth, initialFontSize);

ctx.font = `${fontSize}px Arial`;
ctx.fillText(text, 10, 50);
