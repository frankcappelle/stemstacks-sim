import * as Blockly from 'blockly';

export type IconGraphic = string | SVGElement | { svg: string } | (() => SVGElement);

type ClickHandler = (ctx: { block: Blockly.Block; event: PointerEvent }) => void;

interface InfoIconConfig {
	icon?: IconGraphic;
	onClick?: ClickHandler;
	size?: number;
}

let currentConfig: InfoIconConfig = {
	icon: () => {
		const g = Blockly.utils.dom.createSvgElement(Blockly.utils.Svg.G, {
			class: 'blockly-info-icon-fallback',
		});
		Blockly.utils.dom.createSvgElement(
			Blockly.utils.Svg.CIRCLE,
			{ cx: '8', cy: '8', fill: '#4a90e2', r: '7' },
			g,
		);
		Blockly.utils.dom.createSvgElement(
			Blockly.utils.Svg.TEXT,
			{
				'dominant-baseline': 'central',
				fill: '#fff',
				'font-size': '11',
				'font-weight': 'bold',
				'text-anchor': 'middle',
				x: '8',
				y: '8',
			},
			g,
		).textContent = 'i';
		return g as SVGElement;
	},
	size: 16,
};

export function configureInfoIcon(config: InfoIconConfig): void {
	currentConfig = { ...currentConfig, ...config };
}

function createGraphicElement(targetRoot: SVGElement, size: number): void {
	const icon = currentConfig.icon;
	const group = Blockly.utils.dom.createSvgElement(
		Blockly.utils.Svg.G,
		{
			class: 'blockly-info-icon-root',
		},
		targetRoot,
	);

	const appendSvgElement = (el: SVGElement) => {
		// Ensure element doesn't carry width/height that break layout unless provided
		if (!el.getAttribute('width')) el.setAttribute('width', String(size));
		if (!el.getAttribute('height')) el.setAttribute('height', String(size));
		group.appendChild(el);
	};

	if (typeof icon === 'string') {
		// Assume URL or data URI
		Blockly.utils.dom.createSvgElement(
			Blockly.utils.Svg.IMAGE,
			{
				class: 'blockly-info-icon-image',
				height: String(size),
				href: icon,
				preserveAspectRatio: 'xMidYMid meet',
				width: String(size),
				x: '0',
				y: '0',
			},
			group,
		);
		return;
	}

	if (typeof icon === 'function') {
		appendSvgElement(icon());
		return;
	}

	if ((icon as { svg: string }).svg) {
		const svgString = (icon as { svg: string }).svg;
		const parser = new DOMParser();
		const doc = parser.parseFromString(svgString, 'image/svg+xml');
		const svgEl = doc.documentElement as unknown as SVGElement;
		appendSvgElement(svgEl);
		return;
	}

	// SVGElement
	appendSvgElement(icon as SVGElement);
}

export class InfoIcon extends Blockly.icons.Icon {
	private iconSize: number;

	constructor(sourceBlock: Blockly.Block) {
		super(sourceBlock);
		this.iconSize = currentConfig.size ?? 16;
	}

	getType(): Blockly.icons.IconType<InfoIcon> {
		return new Blockly.icons.IconType<InfoIcon>('info_icon');
	}

	override initView(pointerdownListener: (e: PointerEvent) => void): void {
		if (this.svgRoot) return;
		super.initView(pointerdownListener);
		if (!this.svgRoot) return;
		createGraphicElement(this.svgRoot, this.iconSize);
	}

	override getSize(): Blockly.utils.Size {
		return new Blockly.utils.Size(this.iconSize, this.iconSize);
	}

	override getWeight(): number {
		return 5;
	}

	override onClick(e?: PointerEvent): void {
		const handler = currentConfig.onClick;
		if (handler) {
			handler({ block: this.sourceBlock, event: e as PointerEvent });
		}
	}

	override updateEditable(): void {
		const isEditable = this.sourceBlock?.isEditable();
		if (this.svgRoot) {
			this.svgRoot.style.opacity = isEditable ? '1' : '0.6';
			this.svgRoot.style.cursor = isEditable ? 'pointer' : 'default';
		}
	}

	override isShownWhenCollapsed(): boolean {
		return false;
	}
}

export function addInfoIcon(block: Blockly.Block): InfoIcon {
	const infoIcon = new InfoIcon(block);
	block.addIcon(infoIcon);
	return infoIcon;
}

const blocksWithIcon = new Set<string>();

export function installInfoIconPlugin(workspace?: Blockly.Workspace): void {
	const ws = (workspace as Blockly.WorkspaceSvg) ?? (Blockly as any).getMainWorkspace?.();
	if (!ws) return;

	ws.getAllBlocks(false).forEach((b) => {
		if (!blocksWithIcon.has(b.id)) {
			addInfoIcon(b);
			blocksWithIcon.add(b.id);
		}
	});

	ws.addChangeListener((e) => {
		if (e.type === Blockly.Events.BLOCK_CREATE) {
			const anyEvent = e as any;
			const ids: string[] = anyEvent.ids ?? (anyEvent.blockId ? [anyEvent.blockId] : []);
			ids.forEach((id) => {
				const block = (ws as Blockly.WorkspaceSvg).getBlockById(id);
				if (block && !blocksWithIcon.has(block.id)) {
					addInfoIcon(block);
					blocksWithIcon.add(block.id);
				}
			});
		}
	});
}
