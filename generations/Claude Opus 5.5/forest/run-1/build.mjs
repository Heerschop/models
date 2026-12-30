// Inlines src/parts/*.js (in name order) into src/template.html → index.html.
// The parts are fragments of one ES module, so they share a single scope.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const partsDir = join(root, 'src', 'parts');
const parts = readdirSync(partsDir).filter(f => f.endsWith('.js')).sort();
const script = parts.map(f => `// ═══ ${f} ═══\n` + readFileSync(join(partsDir, f), 'utf8')).join('\n');
const html = readFileSync(join(root, 'src', 'template.html'), 'utf8').replace('/*__SCRIPT__*/', () => script);
writeFileSync(join(root, 'index.html'), html);
console.log(`index.html: ${parts.length} parts, ${(html.length / 1024).toFixed(1)} KB`);
