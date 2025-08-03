import { utils, Workspace, WorkspaceSvg } from 'blockly';

// Blockly Plugins
import { registerFieldColour } from '@blockly/field-colour';
import { registerFieldMultilineInput } from '@blockly/field-multilineinput';
import '@blockly/field-slider';
import '@blockly/field-bitmap';

// Forth Blockly Fields
import '@forth-blockly/fields';

// Forth Related Functions
import '@forth-blockly/utils';

// Blockly Workspace
import useBlocklyWorkspace, { resetZoom } from './useBlocklyWorkspace';

// Register Plugins
registerFieldColour();
registerFieldMultilineInput();

// Export
export const ToolboxInfo = utils.toolbox;
export { useBlocklyWorkspace, resetZoom };
export { WorkspaceSvg, Workspace };
