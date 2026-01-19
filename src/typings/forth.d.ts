import type { RefObject } from 'react';

declare global {
	namespace ForthBlockly {
		interface Contents {
			kind: 'block' | 'button';
			type?: string;
			[key: string]: unknown;
			categorystyle?: string;
		}

		interface ToolboxCategory {
			kind: 'category' | 'search' | 'favourite' | 'label';
			name?: string;
			text?: string;
			color?: string;
			categoryColor?: string;
			icon?: React.ElementType;
			visible?: boolean;
			custom?: string;
			contents?: Contents[] | ToolboxCategory[];
		}

		interface BlocklyToolbox {
			kind: 'categoryToolbox' | 'flyoutToolbox';
			contents: ToolboxCategory[];
		}

		type WorkspaceType = 'frame' | 'function';

		interface CategoryItemProps {
			category: any;
			depth?: number;
			onSelect: (name: string) => void;
			workspaceType: WorkspaceType;
			expandedCategories: Record<string, boolean>;
			toggleCategory: (categoryKey: string) => void;
		}

		interface WorkspaceManagerProps {
			workspaceRef: RefObject<HTMLDivElement | null>;
			workspaceType: WorkspaceType;
			workspaceConfig: any;
			initialJson: any;
			onCodeChange: (code: string) => void;
			onWorkspaceJsonChange: (json: string) => void;
			onWorkspaceRefChange: (workspace: any) => void;
			onCanvasCommandsChange?: (commands: CanvasCommand[]) => void;
			onInitComplete?: (workspace: any) => void;
		}
	}
}
