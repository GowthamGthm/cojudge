import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { extractJava } from './java-reference.mjs';
import { optimized } from './java-optimized-overrides.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
const write = process.argv.includes('--write');
const refresh = process.argv.includes('--refresh-overrides');
const pluginRoot = process.env.COJUDGE_PLUGINS_DIR ||
  join(process.env.COJUDGE_CONTENT_DIR || process.env.COJUDGE_HOME || join(homedir(), 'cojudge'), 'plugins');
const roots = [['bundled', join(repo, 'problems')]];
if (existsSync(pluginRoot)) {
  for (const plugin of readdirSync(pluginRoot, { withFileTypes: true })) {
    const root = join(pluginRoot, plugin.name, 'problems');
    if (plugin.isDirectory() && existsSync(root)) roots.push([plugin.name, root]);
  }
}
let added = 0, skipped = 0, failed = 0;
for (const [pack, root] of roots) {
  let count = 0;
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = join(root, entry.name);
    if (!existsSync(join(dir, 'metadata.json'))) continue;
    try {
      const output = join(dir, 'solution.md');
      const original = existsSync(output) ? readFileSync(output, 'utf8') : '';
      const candidate = optimized[entry.name];
      const metadata = candidate ? JSON.parse(readFileSync(join(dir, 'metadata.json'), 'utf8')) : null;
      const override = metadata?.mode !== 'stdio' ? candidate : null;
      const hasJava = /^```java\s*$/im.test(original);
      const sectionStart = original.lastIndexOf('## Java Solution');
      if (hasJava && !(refresh && override && sectionStart >= 0)) { skipped++; continue; }
      const reference = ['Solution.java', 'Marker.java'].map(f => join(dir, f)).find(existsSync);
      if (!reference) throw new Error('No Java reference');
      const java = override?.code || extractJava(readFileSync(reference, 'utf8'));
      if (/\bisCorrect\s*\(/.test(java)) throw new Error('Validation method remains');
      const newline = original.includes('\r\n') ? '\r\n' : '\n';
      const section = ['## Java Solution', '', '```java', ...java.split(/\r?\n/), '```',
        ...(override ? ['', '### Java approach and complexity', '', override.note] : [])].join(newline);
      const prefix = hasJava && refresh && override ? original.slice(0, sectionStart) : original;
      if (write) writeFileSync(output, prefix.trimEnd() + (prefix.trim() ? newline + newline : '') + section + newline, 'utf8');
      count++;
    } catch (error) {
      failed++;
      console.error(`${pack}/${entry.name}: ${error.message}`);
    }
  }
  added += count;
  console.log(`${pack}: ${count} ${write ? 'updated' : 'planned'}`);
}
console.log(`Total ${added}; already Java ${skipped}; failed ${failed}`);
if (failed) process.exitCode = 1;
