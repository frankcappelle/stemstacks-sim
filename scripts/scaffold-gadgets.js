
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.resolve(__dirname, '..');
const ALL_ITEMS_PATH = path.join(ROOT_DIR, 'all_items.txt');
const GADGETS_DIR = path.join(ROOT_DIR, 'src/content/docs/guides/gadgets');

// Boilerplate template
const getTemplate = (title, gadgetPath) => {
    // Calculate relative path depth for imports
    // Standard path is src/content/docs/guides/gadgets/gadget-name.mdx (depth 0 relative to gadgets dir)
    // But we are in guides/gadgets/...

    // If gadgetPath is "remote-socket", depth is 0 (file is in gadgets/remote-socket.mdx? No wait, usually we put them in subdirs now if they have assets?)
    // Let's assume the standard structure we've been using:
    // Simple: gadgets/remote-socket.mdx
    // Nested: gadgets/speaker/song.mdx

    const parts = gadgetPath.split('/');
    const depth = parts.length + 3; // +3 for ../../../ to get to src/content/docs root from inside the file?

    // Let's count properly.
    // File: src/content/docs/guides/gadgets/category/item.mdx
    // Imports are usually:
    // ../../../../components/BlockExample.astro

    // File: src/content/docs/guides/gadgets/item.mdx
    // Imports are:
    // ../../../components/BlockExample.astro

    let importPrefix = '../'.repeat(parts.length + 2); // +2 for guides/gadgets
    let assetPrefix = '../'.repeat(parts.length); // To get back to gadgets root? No, assets are in src/content/docs/assets

    // Actually, let's stick to the pattern used in existing files.
    // BlockExample is in src/components/BlockExample.astro
    // File is in src/content/docs/guides/gadgets/<path>.mdx
    // Path depth: 4 + parts.length - 1 (since filename is one part)

    // Let's simplify.
    // If path is "remote-socket", file is at guides/gadgets/remote-socket.mdx.
    // Depth to src is 4. -> ../../../..

    // If path is "speaker/song", file is at guides/gadgets/speaker/song.mdx
    // Depth to src is 5. -> ../../../../..

    const backToSrc = '../'.repeat(parts.length + 3);
    // Wait, guides/gadgets/file.mdx -> ../../.. gets to content/docs/

    // Let's look at a reference file.
    // PROMPTED FILE: src/content/docs/guides/gadgets/push-button/push-button.mdx
    // Path: push-button/push-button (2 parts)
    // Import: ../../../../../components/BlockExample.astro
    // 2 parts + 3 = 5. Correct.

    // PROMP IT: src/content/docs/guides/gadgets/gyro/gyroscope.mdx
    // Path: gyro/gyroscope (2 parts)
    // Import: ../../../../../components/BlockExample.astro

    // PROMP IT: src/content/docs/guides/gadgets/remote-socket.mdx
    // Path: remote-socket (1 part)
    // Import: ../../../../components/BlockExample.astro
    // 1 part + 3 = 4. Correct.

    const componentImport = '../'.repeat(parts.length + 3) + 'components/';

    // Assets are in src/content/docs/assets/<gadget-name>
    // Asset path from file:
    // File: guides/gadgets/push-button/push-button.mdx
    // Asset: ../../../assets/push-button/...
    // ../../../ gets us to src/content/docs

    const assetsImport = '../'.repeat(parts.length + 1) + 'assets/';

    const gadgetName = parts[parts.length - 1];
    // Main gadget folder name (e.g. for speaker/song, assets might be in speaker? or song?)
    // Usually assets are flat or match structure. 
    // Let's assume assets are at assets/<path>

    return `---
title: ${title}
description: Guide for the ${title} block.
---

import { Aside, Card, CardGrid, Icon } from '@astrojs/starlight/components';
import { Image } from 'astro:assets';
import BlockExample from '${componentImport}BlockExample.astro';
import BlockCode from '${componentImport}BlockCode.astro';

The **${title}** block is a component used for ${title} operations.

## Hardware Setup

This block is a software component and does not require specific hardware connections. However, it is used within the StemCube environment.

1.  **Locate Port**: N/A
2.  **Connect**: N/A
3.  **Secure**: N/A

<Aside type="note">
  This is a software-only block.
</Aside>


### StemCube Connections

<br />

{/* <Image src={import('${assetsImport}${gadgetPath}/stemcube-${gadgetName}.webp')} alt="StemCube Connection Setup" style="border-radius: 16px; border: 3px solid black; margin-left: 40px;" /> */}


## Using the Block

To use this block, drag it from the toolbox.

### The Block

{/* <Image src={import('${assetsImport}${gadgetPath}/block-${gadgetName}.webp')} alt="${title} Block" /> */}

### Block Parameters

<CardGrid>
  <Card title="Parameter 1" icon="setting">
    Description of parameter 1.
  </Card>
</CardGrid>

## Example Activity: Using ${title}

Let's create a simple program to demonstrate this block.

### Scenario
We will use the ${title} block to perform a basic operation.

### Step-by-Step Implementation

<BlockExample gadget="${gadgetName}" />

### Code / Logic

{/* <BlockCode code={forthCode} /> */}

## Challenge

<Aside type="tip" title="Try this!">
  Can you use this block in a more complex way? Try combining it with other blocks!
</Aside>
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

    let inGadgets = false;
    const gadgets = [];

    for (let line of lines) {
        line = line.trim();
        if (!line) continue;

        if (line === '=== GADGETS ===') {
            inGadgets = true;
            continue;
        } else if (line.startsWith('===') && inGadgets) {
            inGadgets = false;
            break;
        }

        if (inGadgets) {
            gadgets.push(line);
        }
    }

    console.log(`Found ${gadgets.length} gadgets in all_items.txt`);

    gadgets.forEach(gadget => {
        // Gadget line can be "remote-socket" or "speaker/song"
        const filePath = path.join(GADGETS_DIR, `${gadget}.mdx`);
        const dirPath = path.dirname(filePath);

        if (!fs.existsSync(filePath)) {
            console.log(`Creating missing guide: ${gadget}`);

            if (!fs.existsSync(dirPath)) {
                fs.mkdirSync(dirPath, { recursive: true });
            }

            // Format title: "remote-socket" -> "Remote Socket", "speaker/song" -> "Song"
            const parts = gadget.split('/');
            const name = parts[parts.length - 1];
            const title = name.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');

            const fileContent = getTemplate(title, gadget);
            fs.writeFileSync(filePath, fileContent);
        } else {
            // console.log(`Guide exists: ${gadget}`);
        }
    });

    console.log('Done scaffolding.');
};

run();
