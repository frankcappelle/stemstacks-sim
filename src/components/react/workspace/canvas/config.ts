// Theme constants aligned with Tailwind color palette
export const THEME = {
	colors: {
		// Using Tailwind gray scale
		background: '#111827', // gray-900
		buttonActive: '#EF4444', // gray-700
		buttonInactive: '#D1D5DB', // gray-600
		defaultScreen: '#2563EB', // gray-100
		divider: '#374151', // gray-700

		// Using Tailwind blue
		frameAccent: '#4B5563', // blue-600

		// Using Tailwind red and gray
		frameStroke: '#374151', // red-500
		lightActive: '#FBBF24', // gray-300
		motorBase: '#4B5563', // gray-300
		motorShaft: '#9CA3AF', // red-500

		// Using Tailwind grays for motor
		portArea: '#F3F4F6', // gray-600
		sliderHandle: '#EF4444', // gray-400

		// Using Tailwind yellow for light
		sliderTrack: '#D1D5DB', // amber-400
	},
	portFallbacks: {
		base: '#B91C1C', // red-700
		connector: '#111827', // gray-900
	},
	// Port fallback colors
	shadows: {
		elements: '0 2px 4px rgba(0,0,0,0.25)',
		frameInset: '10px 10px 20px rgba(0,0,0,0.25)',
	},
	text: {
		accent: '#2563EB', // gray-900
		light: '#F9FAFB', // gray-600
		primary: '#111827', // gray-50
		secondary: '#4B5563', // blue-600
	},
};

// Define port positions on the canvas - spread evenly across top area
export const PORT_POSITIONS = {
	1: { x: 53, y: 50 }, // First position at 1/6 of canvas width
	2: { x: 107, y: 50 }, // Second position at 2/6 of canvas width
	3: { x: 160, y: 50 }, // Third position at 3/6 of canvas width
	4: { x: 213, y: 50 }, // Fourth position at 4/6 of canvas width
	5: { x: 267, y: 50 }, // Fifth position at 5/6 of canvas width
};

// Size of the port images
export const PORT_SIZE = { height: 60, width: 50 }; // Slightly reduced height to prevent overlapping

// Layout constants
export const CANVAS_WIDTH = 320;
export const CANVAS_HEIGHT = 433; // 110 (port area) + 3 (divider) + 320 (main screen)
export const PORT_AREA_HEIGHT = 110; // Keeping the same port area height
export const DIVIDER_HEIGHT = 3; // Keeping the same divider height
export const PORT_LABEL_OFFSET = 45; // Keeping the same vertical offset for port labels
