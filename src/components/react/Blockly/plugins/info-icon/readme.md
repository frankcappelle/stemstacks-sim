# Info Icon Plugin (Minimal API)

A lightweight Blockly icon plugin that auto-attaches an info icon to all blocks. Only two inputs are configurable:

- icon: URL string, inline SVG string via `{ svg: string }`, an `SVGElement`, or a factory `() => SVGElement`
- onClick: `(ctx: { block: Blockly.Block; event: PointerEvent }) => void`

## Install and Use

```ts
import { configureInfoIcon, installInfoIconPlugin } from '../plugins/info-icon';

configureInfoIcon({
  icon: '/icons/info.svg',
  onClick: ({ block }) => { console.log('Info for', block.type); },
  size: 16, // optional
});

// After you create or have a workspace
installInfoIconPlugin(workspace);
// or call without args if you rely on Blockly.getMainWorkspace()
// installInfoIconPlugin();
```

## API

- configureInfoIcon(config): set the icon graphic and click handler
- installInfoIconPlugin(workspace?): attach icons to existing + future blocks
- addInfoIcon(block): manually add to a specific block instance

## Styling

Basic classes are provided to keep CSS minimal:

- `.blockly-info-icon-root`
- `.blockly-info-icon-image`

Adjust with your own CSS if needed.