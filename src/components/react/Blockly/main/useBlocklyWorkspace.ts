import { useEffect, useRef } from 'react';

import { Events, inject, serialization, svgResize, Touch, type WorkspaceSvg } from 'blockly';

import type { UseBlocklyProps } from './BlocklyWorkspaceProps';
import { type DebouncedFunc, debounce } from './debounce';

function importFromJson(
	json: object,
	workspace: WorkspaceSvg,
	onImportError?: (error: any) => void,
) {
	try {
		// Disable events during import to prevent populateBlockPort from overriding imported values
		Events.disable();
		try {
			serialization.workspaces.load(json, workspace);
		} finally {
			Events.enable();
		}
		return true;
	} catch (e) {
		if (onImportError) {
			console.error('Error importing JSON', e);
			onImportError(e);
		}
		return false;
	}
}

function fireZoomEvent(workspace: WorkspaceSvg) {
	const uiEvent = new (Events.get(Events.CLICK))(null, workspace.id, 'zoom_controls');
	Events.fire(uiEvent);
}

export function resetZoom(workspace: WorkspaceSvg, e?: PointerEvent) {
	workspace.markFocused();

	const targetScale = workspace.options.zoomOptions.startScale;
	const currentScale = workspace.scale;
	const speed = workspace.options.zoomOptions.scaleSpeed;
	const amount = Math.log(targetScale / currentScale) / Math.log(speed);
	workspace.beginCanvasTransition();
	workspace.zoomCenter(amount);
	workspace.scrollCenter();

	setTimeout(workspace.endCanvasTransition.bind(workspace), 500);
	fireZoomEvent(workspace);
	Touch.clearTouchIdentifier(); // Don't block future drags.
	if (e) {
		e.stopPropagation(); // Don't start a workspace scroll.
		e.preventDefault(); // Stop double-clicking from selecting text.
	}
}

const useBlocklyWorkspace = ({
	ref,
	initialJson,
	workspaceConfiguration,
	onWorkspaceChange,
	onImportXmlError,
	onImportError,
	onInject,
	onDispose,
	disableOrphans = false,
	onFinishedLoading,
}: UseBlocklyProps): {
	workspace: WorkspaceSvg | null;
} => {
	onImportError = onImportError ?? onImportXmlError;

	const workspaceRef = useRef<WorkspaceSvg | null>(null);

	const workspaceConfigurationRef = useRef(workspaceConfiguration);
	const onInjectRef = useRef(onInject);
	const onDisposeRef = useRef(onDispose);

	const debouncedHandleWorkspaceChanged =
		useRef<DebouncedFunc<(workspace: WorkspaceSvg) => void>>(null);

	// Workspace creation
	// biome-ignore lint/correctness/useExhaustiveDependencies: prevent infinite loop
	useEffect(() => {
		if (!ref || !ref.current || workspaceRef.current) {
			return;
		}

		const newWorkspace = inject(ref.current, {
			...workspaceConfigurationRef.current,
			// Configure the move options to help with drag issues
			move: {
				...(workspaceConfigurationRef.current.move || {}),
				drag: true,
				scrollbars: true,
			},
		});

		if (onInjectRef.current) {
			onInjectRef.current(newWorkspace);
		}

		if (initialJson && Object.keys(initialJson).length > 0) {
			importFromJson(initialJson, newWorkspace, onImportError);
		}

		newWorkspace.getToolbox()?.setVisible(false);
		svgResize(newWorkspace);

		if (disableOrphans) {
			newWorkspace.addChangeListener(Events.disableOrphans);
		}

		if (onFinishedLoading) {
			onFinishedLoading();
		}

		workspaceRef.current = newWorkspace;

		// center the workspace
		resetZoom(newWorkspace, new PointerEvent('click'));

		// // Add a handler to capture drag end events and clean up any orphaned insertion markers
		// newWorkspace.addChangeListener((event: Blockly.Events.Abstract) => {
		//   if (event.type === Blockly.Events.BLOCK_DRAG) {
		//     // Check if this is a drag end event
		//     if (event instanceof Blockly.Events.BlockDrag && !event.isStart) {
		//       // When drag ends, ensure workspace is properly cleaned up
		//       try {
		//         // Force garbage collection of any orphaned blocks
		//         setTimeout(() => {
		//           if (workspaceRef.current) {
		//             workspaceRef.current.cleanUp();
		//           }
		//         }, 0);
		//       } catch (err) {
		//         console.log('Error handling drag cleanup:', err);
		//       }
		//     }
		//   }
		// });

		// Resize handling
		const resizeObserver = new ResizeObserver(() => {
			svgResize(newWorkspace);
		});
		if (ref.current) {
			resizeObserver.observe(ref.current);
		}

		return () => {
			resizeObserver.disconnect();
			newWorkspace.dispose();
			workspaceRef.current = null;
			if (onDisposeRef.current) {
				onDisposeRef.current(newWorkspace);
			}
		};
	}, [ref, disableOrphans, onFinishedLoading, onImportError]);

	// Add this useEffect to handle debounce creation
	useEffect(() => {
		debouncedHandleWorkspaceChanged.current = debounce((workspace: WorkspaceSvg) => {
			if (onWorkspaceChange) {
				onWorkspaceChange(workspace);
			}
		}, 300);

		return () => {
			debouncedHandleWorkspaceChanged.current?.cancel();
		};
	}, [onWorkspaceChange]);

	// Update the workspace change listener
	useEffect(() => {
		const workspace = workspaceRef.current;
		if (!workspace || !debouncedHandleWorkspaceChanged.current) return;

		const listener = () => {
			if (workspaceRef.current) {
				debouncedHandleWorkspaceChanged.current?.debouncedFunction(workspaceRef.current);
			}
		};

		workspace.addChangeListener(listener);
		return () => {
			workspace.removeChangeListener(listener);
			debouncedHandleWorkspaceChanged.current?.cancel();
		};
	});

	return { workspace: workspaceRef.current };
};

export default useBlocklyWorkspace;
