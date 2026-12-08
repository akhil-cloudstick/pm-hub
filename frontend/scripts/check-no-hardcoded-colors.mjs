// Guardrail: fails if any .css/.tsx file outside styles/tokens.css hardcodes
// a hex or rgb(a) color. All color must come from the CSS variable tokens.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const COLOR_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\(/g;
// Allowed: macOS traffic-light dots (decorative, theme-neutral), not a themed value.
const ALLOW = new Set([path.join('src', 'components', 'AppShell.css')]);

function walk(dir, files = []) {
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, files);
    else if (/\.(css|tsx)$/.test(e.name)) files.push(p);
  }
  return files;
}

const srcDir = path.join(process.cwd(), 'src');
const files = walk(srcDir).filter(
  (f) => !f.endsWith(path.join('styles', 'tokens.css')) && !ALLOW.has(path.relative(process.cwd(), f))
);

let failed = false;
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const matches = text.match(COLOR_RE);
  if (matches) {
    failed = true;
    console.error(`Hardcoded color in ${path.relative(process.cwd(), file)}: ${matches.join(', ')}`);
  }
}

if (failed) {
  console.error('\nFailed: hardcoded colors found outside src/styles/tokens.css');
  process.exit(1);
} else {
  console.log('OK: no hardcoded colors outside src/styles/tokens.css');
}
