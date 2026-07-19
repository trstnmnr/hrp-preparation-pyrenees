import { copyFileSync, mkdirSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
copyFileSync('index.html', 'dist/index.html');
copyFileSync('robots.txt', 'dist/robots.txt');

console.log('Static site built in dist/');

