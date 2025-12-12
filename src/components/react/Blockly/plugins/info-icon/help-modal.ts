// Lightweight DOM modal helper for showing a help iframe

let styleInjected = false;
let overlayEl: HTMLDivElement | null = null;

function injectStyles() {
	if (styleInjected) return;
	styleInjected = true;
	const style = document.createElement('style');
	style.setAttribute('data-ss-help-styles', '');
	style.textContent = `
		.ss-help-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); backdrop-filter: blur(2px); display: flex; align-items: center; justify-content: center; z-index: 10000; }
		.ss-help-modal { width: min(100vw - 32px, 900px); height: min(100vh - 32px, 900px); background: var(--background, #0b0f16); color: var(--foreground, #e5e7eb); border-radius: 14px; box-shadow: 0 20px 60px rgba(0,0,0,0.45); border: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; overflow: hidden; }
		.ss-help-header { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; background: rgba(255,255,255,0.04); border-bottom: 1px solid rgba(255,255,255,0.06); }
		.ss-help-title { font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto; font-size: 14px; opacity: 0.9; }
		.ss-help-close { appearance: none; border: 0; background: transparent; color: inherit; opacity: 0.8; cursor: pointer; border-radius: 8px; padding: 6px; transition: background 0.2s, opacity 0.2s; }
		.ss-help-close:hover { background: rgba(255,255,255,0.06); opacity: 1; }
		.ss-help-body { flex: 1; }
		.ss-help-iframe { width: 100%; height: 100%; border: 0; background: var(--background, #0b0f16); }
	`;
	document.head.appendChild(style);
}

export function closeHelpModal(): void {
	if (overlayEl) {
		overlayEl.remove();
		overlayEl = null;
		document.removeEventListener('keydown', handleEsc);
	}
}

function handleEsc(e: KeyboardEvent) {
	if (e.key === 'Escape') closeHelpModal();
}

export function openHelpModal(url: string): void {
	injectStyles();
	closeHelpModal();

	overlayEl = document.createElement('div');
	overlayEl.className = 'ss-help-overlay';
	overlayEl.addEventListener('click', (e) => {
		if (e.target === overlayEl) closeHelpModal();
	});

	const modal = document.createElement('div');
	modal.className = 'ss-help-modal';

	const header = document.createElement('div');
	header.className = 'ss-help-header';

	const title = document.createElement('div');
	title.className = 'ss-help-title';
	title.textContent = 'Help';

	const closeBtn = document.createElement('button');
	closeBtn.className = 'ss-help-close';
	closeBtn.setAttribute('aria-label', 'Close');
	closeBtn.innerHTML = '&#x2715;';
	closeBtn.addEventListener('click', () => closeHelpModal());

	header.appendChild(title);
	header.appendChild(closeBtn);

	const body = document.createElement('div');
	body.className = 'ss-help-body';

	const iframe = document.createElement('iframe');
	iframe.className = 'ss-help-iframe';
	iframe.src = url;
	iframe.referrerPolicy = 'no-referrer-when-downgrade';
	iframe.allow = 'fullscreen; clipboard-read; clipboard-write;';
	iframe.sandbox.add('allow-same-origin', 'allow-scripts', 'allow-forms', 'allow-popups');

	body.appendChild(iframe);
	modal.appendChild(header);
	modal.appendChild(body);
	overlayEl.appendChild(modal);
	document.body.appendChild(overlayEl);

	document.addEventListener('keydown', handleEsc);
}
