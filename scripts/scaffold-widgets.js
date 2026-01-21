
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '..');
const ALL_ITEMS_PATH = path.join(ROOT_DIR, 'all_items.txt');
const WIDGETS_DIR = path.join(ROOT_DIR, 'src/content/docs/guides/widgets');

// Boilerplate template
const getTemplate = (title, widgetPath) => {
    const parts = widgetPath.split('/');
    // widgetPath e.g. "button/slide-switch" -> parts ["button", "slide-switch"]

    // Import depth calculation
    // File at src/content/docs/guides/widgets/<widgetPath>.mdx
    // Depth relative to src/content/docs is 3 + parts.length - 1?
    // Let's count back to src/

    // File: guides/widgets/button/slide-switch.mdx
    // To src: ../../../../
    // parts.length = 2. 
    // Need 4 ../

    // File: guides/widgets/from-widget-dropdown.mdx
    // To src: ../../../
    // parts.length = 1
    // Need 3 ../

    // Formula: parts.length + 2

    const componentImport = '../'.repeat(parts.length + 3) + 'components/';
    const assetsImport = '../'.repeat(parts.length + 1) + 'assets/';
    const blocksImport = '../'.repeat(parts.length) + 'blocks/';

    const widgetName = parts[parts.length - 1]; // e.g. "slide-switch"

    return `---
title: ${title}
description: Guide for the ${title} widget.
---

import { Aside, Card, CardGrid, Icon } from '@astrojs/starlight/components';
import { Image } from 'astro:assets';
import BlockExample from '${componentImport}BlockExample.astro';
import BlockCode from '${componentImport}BlockCode.astro';
import forthCode from '${assetsImport}${widgetName}/block-forth-${widgetName}.md?raw';

The **${title}** widget is used for ${title} interactions.

## Setup

<Aside type="note">
  This is a widget component.
</Aside>

## Using the Widget

To use this widget, drag it from the **Widgets** toolbox.

### The Block

{/* <Image src={import('${assetsImport}${widgetName}/block-${widgetName}.webp')} alt="${title} Block" /> */}

### Parameters

<CardGrid>
  <Card title="Parameter 1" icon="setting">
    Description of parameter 1.
  </Card>
</CardGrid>

## Example Activity

Let's create a simple program.

### Scenario
Demonstrate ${title} usage.

### Step-by-Step

<BlockExample gadget="${widgetName}" />

### Code

{/* <BlockCode code={null} /> */}
`;
};

// Main function
const run = () => {
    if (!fs.existsSync(ALL_ITEMS_PATH)) {
        console.error('all_items.txt not found!');
        return;
    }

    const content = fs.readFileSync(ALL_ITEMS_PATH, 'utf-8');
    const lines = content.split('\n');

    let inWidgets = false;
    const widgets = [];

    for (let line of lines) {
        line = line.trim();
        if (!line) continue;

        if (line === '=== WIDGETS ===') {
            inWidgets = true;
            continue;
        } else if (line.startsWith('===') && inWidgets) {
            inWidgets = false;
            break;
        }

        if (inWidgets) {
            widgets.push(line);
        }
    }

    console.log(`Found ${widgets.length} widgets in all_items.txt`);

    widgets.forEach(widget => {
        // widget line can be "from-widget-dropdown" or "button/slide-switch"

        // Special mapping check? 
        // If "from-widget-dropdown" exists in a subdir "widget-dropdown/from-widget-dropdown.mdx", we should probably respect that...
        // But for now, let's just stick to the text file structure. The user can move them later if they want structure changes.
        // Actually, preventing duplication is better.

        const basicFilePath = path.join(WIDGETS_DIR, `${widget}.mdx`);

        // Check if file exists at declared path
        if (fs.existsSync(basicFilePath)) {
            // console.log(`Guide exists: ${widget}`);
            return;
        }

        // Check if file exists in a "smart" subdirectory? 
        // No, let's keep it simple. If it's not where it says it is, we create it.
        // If the user wants it elsewhere, they should update all_items.txt

        console.log(`Creating missing guide: ${widget}`);

        const dirPath = path.dirname(basicFilePath);
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
        }

        const parts = widget.split('/');
        const name = parts[parts.length - 1];
        const title = name.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');

        const fileContent = getTemplate(title, widget);
        fs.writeFileSync(basicFilePath, fileContent);
    });

    console.log('Done scaffolding widgets.');
};

run();
