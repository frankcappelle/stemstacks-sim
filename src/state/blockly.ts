import { atom, computed } from 'nanostores';
import { persistentAtom } from '@nanostores/persistent';

import { defaultFrameWorkspaceJson, defaultFunctionWorkspaceJson } from './constants';

export { defaultFrameWorkspaceJson, defaultFunctionWorkspaceJson };

// Code Persistent Atoms
export const $frameCode = persistentAtom('frameCode');
export const $functionCode = persistentAtom('functionCode');

// Workspace Persistent Atoms
export const $frameWorkspaceJson = persistentAtom('frameWorkspaceJson', defaultFrameWorkspaceJson, {
	decode: JSON.parse,
	encode: JSON.stringify,
});
export const $functionWorkspaceJson = persistentAtom(
	'functionWorkspaceJson',
	defaultFunctionWorkspaceJson,
	{
		decode: JSON.parse,
		encode: JSON.stringify,
	},
);

// Workspace Refs
export const $frameWorkspaceRef = atom<any>(null);
export const $functionWorkspaceRef = atom<any>(null);

// Workspace Initialization State
export const $frameWorkspaceInitialized = atom<boolean>(false);

// Filename Persistent Atom
export const $currentFilename = persistentAtom('currentFilename', 'Untitled Project');

// Code Update Functions
export const updateFrameCode = (code: string) => {
	$frameCode.set(code);
};
export const updateFunctionCode = (code: string) => {
	$functionCode.set(code);
};
export const updateFrameWorkspaceJson = (workspace: string) => {
	$frameWorkspaceJson.set(workspace);
};

export const updateFunctionWorkspaceJson = (workspace: string) => {
	$functionWorkspaceJson.set(workspace);
};

export const updateFrameWorkspaceRef = (workspace: any) => {
	$frameWorkspaceRef.set(workspace);
};

export const updateFunctionWorkspaceRef = (workspace: any) => {
	$functionWorkspaceRef.set(workspace);
};

// Filename Update Function
export const updateCurrentFilename = (filename: any) => {
	$currentFilename.set(filename);
};

// Workspace Reset Functions
export const resetFrameWorkspaceJson = () => {
	$frameWorkspaceJson.set(defaultFrameWorkspaceJson);
};
export const resetFunctionWorkspaceJson = () => {
	$functionWorkspaceJson.set(defaultFunctionWorkspaceJson);
};

// Computed Functions
export const $forthCode = computed([$frameCode, $functionCode], (frameCode, functionCode) => {
	return `${frameCode}\n${functionCode}\n`;
});
