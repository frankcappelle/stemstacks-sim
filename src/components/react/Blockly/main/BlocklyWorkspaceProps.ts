import type { RefObject } from 'react';

import type { BlocklyOptions, Toolbox, WorkspaceSvg } from 'blockly';

export interface CommonBlocklyProps {
	initialXml?: string;
	initialJson?: object;
	toolboxConfiguration?: Toolbox;
	workspaceConfiguration: BlocklyOptions;
	onWorkspaceChange?: (workspace: WorkspaceSvg) => void;
	onImportXmlError?: (error: unknown) => void;
	onImportError?: (error: unknown) => void;
	onInject?: (newWorkspace: WorkspaceSvg) => void;
	onDispose?: (workspace: WorkspaceSvg) => void;
}
export interface BlocklyWorkspaceProps extends CommonBlocklyProps {
	editorRef?: RefObject<HTMLDivElement | null>;
	className?: string;
	onXmlChange?: (xml: string) => void;
	onJsonChange?: (worksapceJson: object) => void;
	workspaceObject?: WorkspaceSvg;
}
export interface UseBlocklyProps extends CommonBlocklyProps {
	ref: RefObject<HTMLDivElement | null>;
	debounceTime?: number;
	disableOrphans?: boolean;
	onFinishedLoading?: () => void;
}
