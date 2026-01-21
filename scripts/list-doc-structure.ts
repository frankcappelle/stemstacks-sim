
import { readdir, stat, writeFile } from 'fs/promises';
import { join, relative } from 'path';

const GUIDES_DIR = 'src/content/docs/guides';
const OUTPUT_FILE = 'guides_structure.txt';

async function getFileStructure(dir: string, depth = 0): Promise<string[]> {
    const lines: string[] = [];
    const indent = '  '.repeat(depth);

    // Read directory
    const items = await readdir(dir);

    // Sort items: directories first, then files
    const dirs: string[] = [];
    const files: string[] = [];

    for (const item of items) {
        if (item.startsWith('.') || item === 'index.mdx' || item.endsWith('.png')) continue; // Skip dotfiles, index, images

        const fullPath = join(dir, item);
        const stats = await stat(fullPath);

        if (stats.isDirectory()) {
            dirs.push(item);
        } else if (item.endsWith('.mdx')) {
            files.push(item);
        }
    }

    dirs.sort();
    files.sort();

    for (const d of dirs) {
        lines.push(`${indent}${d}/`);
        const subLines = await getFileStructure(join(dir, d), depth + 1);
        lines.push(...subLines);
    }

    for (const f of files) {
        lines.push(`${indent}${f}`);
    }

    return lines;
}

async function main() {
    console.log(`Scanning ${GUIDES_DIR}...`);
    const lines: string[] = [];

    // Explicitly do Blocks, Widgets, Gadgets to keep high level order or just walk root
    // User probably wants the sub-content.
    // Let's walk the known roots.

    const roots = ['blocks', 'widgets', 'gadgets'];

    for (const root of roots) {
        lines.push(`${root}/`);
        const rootDir = join(GUIDES_DIR, root);
        try {
            const subLines = await getFileStructure(rootDir, 1);
            lines.push(...subLines);
        } catch (e) {
            console.warn(`Could not read ${rootDir}`, e);
        }
    }

    await writeFile(OUTPUT_FILE, lines.join('\n'), 'utf-8');
    console.log(`Wrote structure to ${OUTPUT_FILE}`);
}

main().catch(console.error);
