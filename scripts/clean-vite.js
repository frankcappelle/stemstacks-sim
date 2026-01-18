import { rmSync, existsSync } from 'fs';
import { join } from 'path';

const vitePath = join(process.cwd(), 'node_modules', '.vite');

if (existsSync(vitePath)) {
    try {
        rmSync(vitePath, { recursive: true, force: true });
        console.log('Cleaned .vite cache');
    } catch (error) {
        console.warn('Failed to clean .vite cache:', error.message);
    }
}
