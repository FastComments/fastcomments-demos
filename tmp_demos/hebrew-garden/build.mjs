#!/usr/bin/env node
// Static demo: no bundler, just stage the page into dist/.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(ROOT, 'dist');
// The CSV lists the commenter-facing widget strings, English next to Hebrew, for translation review.
const ENTRIES = ['index.html', 'demo.css', 'demo.js', 'fastcomments-widget-hebrew.csv'];

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
for (const entry of ENTRIES) {
    cpSync(resolve(ROOT, entry), resolve(DIST, entry), { recursive: true });
}
console.log(`Staged ${ENTRIES.length} entries into dist/`);
