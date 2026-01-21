
import { readFile, writeFile, stat } from 'fs/promises';
import { join, dirname } from 'path';
import { existsSync } from 'fs';

const STRUCTURE_FILE = 'guides_structure.txt';
// Map user-friendly names to actual directory names
const DOC_ROOTS: Record<string, string> = {
    'Blocks': 'src/content/docs/guides/blocks',
    'blocks': 'src/content/docs/guides/blocks',
    'Widgets': 'src/content/docs/guides/widgets',
    'widgets': 'src/content/docs/guides/widgets',
    'Gadgets': 'src/content/docs/guides/gadgets',
    'gadgets': 'src/content/docs/guides/gadgets'
};

interface TreeItem {
    name: string;
    type: 'file' | 'directory';
    children: TreeItem[];
    parent?: TreeItem;
    originalLine: string;
}

async function main() {
    const content = await readFile(STRUCTURE_FILE, 'utf-8');
    const lines = content.split('\n').filter(l => l.trim().length > 0);

    const rootItems: TreeItem[] = [];
    const stack: { item: TreeItem, indent: number }[] = [];

    // Parse the indented text file into a tree
    for (const line of lines) {
        const indentMatch = line.match(/^(\s*)/);
        const indent = indentMatch ? indentMatch[1].length : 0;
        const trimmed = line.trim();
        const isDir = trimmed.endsWith('/');
        const name = isDir ? trimmed.slice(0, -1) : trimmed;

        const newItem: TreeItem = {
            name,
            type: isDir ? 'directory' : 'file',
            children: [],
            originalLine: line
        };

        if (stack.length === 0) {
            rootItems.push(newItem);
            stack.push({ item: newItem, indent });
        } else {
            // Find parent
            while (stack.length > 0 && stack[stack.length - 1].indent >= indent) {
                stack.pop();
            }

            if (stack.length > 0) {
                const parent = stack[stack.length - 1].item;
                parent.children.push(newItem);
                newItem.parent = parent;
                stack.push({ item: newItem, indent });
            } else {
                rootItems.push(newItem);
                stack.push({ item: newItem, indent });
            }
        }
    }

    // Traverse and apply order
    const processedfiles = new Set<string>();

    for (const root of rootItems) {
        // Resolve actual base dir
        const baseDir = DOC_ROOTS[root.name] || `src/content/docs/guides/${root.name.toLowerCase()}`;

        if (!existsSync(baseDir)) {
            console.warn(`Warning: Root directory ${baseDir} does not exist. Skipping ${root.name}.`);
            continue;
        }

        await processItem(root, baseDir, processedfiles);
    }
}

async function processItem(item: TreeItem, currentPath: string, processedFiles: Set<string>) {
    // Process children to assign order
    for (let i = 0; i < item.children.length; i++) {
        const child = item.children[i];

        // Construct full path for this item
        // If it's a directory, we check existence.
        // If file, we check existence.
        // Note: child.name is just the segment.

        const childFullPath = join(currentPath, child.name);

        // Determine the target file path for frontmatter update
        let targetFile = '';
        if (child.type === 'file') {
            targetFile = childFullPath;
        } else {
            targetFile = join(childFullPath, 'index.mdx');
        }

        // DEDUPLICATION: Check if we've already processed this file
        if (processedFiles.has(targetFile)) {
            console.log(`Skipping order update for duplicate: ${child.name} at ${targetFile}`);
            // If it's a directory, we MUST still recurse because its children might be new/different in this instance of the tree
            if (child.children.length > 0) {
                await processItem(child, childFullPath, processedFiles);
            }
            continue;
        }

        // Check existence
        if (!existsSync(targetFile)) {
            // If directory index doesn't exist, we can't order the folder via frontmatter.
            // But valid folders might not have index.mdx. 
            // If valid folder without index, we can't strict order it yet (Starlight limitation without index).
            // But we can recurse into it.
            if (child.type === 'directory' && existsSync(childFullPath)) {
                // Folder exists but no index. Just recurse.
                // We can't apply order TO the folder, but can order items INSIDE it.
                // Treat accumulated children index 'i' as order?
            } else {
                if (child.type === 'file') {
                    console.warn(`File not found: ${targetFile}`);
                }
                continue; // Skip processing children if this path is invalid
            }
        }

        // Apply order if target file exists
        if (existsSync(targetFile)) {
            // Calculate order value - using increments of 10
            const order = (i + 1) * 10;
            const updated = await applyOrder(targetFile, order);
            if (updated) {
                processedFiles.add(targetFile);
            }
        }

        if (child.children.length > 0) {
            await processItem(child, childFullPath, processedFiles);
        }
    }
}

async function applyOrder(filePath: string, order: number): Promise<boolean> {
    try {
        const content = await readFile(filePath, 'utf-8');
        const newContent = updateFrontmatter(content, order);
        if (newContent !== content) {
            await writeFile(filePath, newContent, 'utf-8');
            console.log(`Updated order (${order}) for ${dirname(filePath).split(/[/\\]/).pop()}/${dirname(filePath).split(/[/\\]/).pop() === 'src' ? '' : ''}${filePath.split(/[/\\]/).pop()}`);
            return true;
        }
        return true; // Content was already correct or no change needed, but consider 'processed'
    } catch (e) {
        console.error(`Error processing ${filePath}`, e);
        return false;
    }
}

function updateFrontmatter(content: string, order: number): string {
    const frontmatterRegex = /^---\s*[\r\n]([\s\S]*?)[\r\n]---/;
    const match = content.match(frontmatterRegex);

    if (!match) return content;

    let fmContent = match[1];

    // Check if sidebar property exists
    if (fmContent.match(/^sidebar:/m)) {
        // sidebar exists, check order
        if (fmContent.match(/^\s+order:/m)) {
            // Update existing order
            fmContent = fmContent.replace(/(\s+order:)\s*\d+/g, `$1 ${order}`);
        } else {
            // Add order to existing sidebar
            fmContent = fmContent.replace(/^sidebar:/m, `sidebar:\n  order: ${order}`);
        }
    } else {
        // Add sidebar property
        fmContent += `\nsidebar:\n  order: ${order}`;
    }

    return content.replace(frontmatterRegex, `---\n${fmContent}\n---`);
}

main().catch(console.error);
