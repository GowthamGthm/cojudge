import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

// Run from any directory. Existing nonempty walkthroughs are never overwritten.
// Optional walkthrough-notes.json beside a problem supplies approach, time and space.
const repo = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const pluginRoot = process.env.COJUDGE_PLUGINS_DIR ||
  join(process.env.COJUDGE_CONTENT_DIR || process.env.COJUDGE_HOME || join(homedir(), 'cojudge'), 'plugins');
const roots = [join(repo, 'problems')];
if (existsSync(pluginRoot)) {
  for (const entry of readdirSync(pluginRoot, { withFileTypes: true })) {
    const root = join(pluginRoot, entry.name, 'problems');
    if (entry.isDirectory() && existsSync(root)) roots.push(root);
  }
}
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--problems') roots.push(resolve(args[++i]));
  else if (args[i] !== '--dry-run') throw new Error('Usage: node scripts/generate-java-walkthroughs.mjs [--dry-run] [--problems directory]');
}

import { extractJava } from './java-reference.mjs';

let existing = 0, generated = 0, failed = 0;
for (const root of [...new Set(roots)]) {
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = join(root, entry.name);
    if (!existsSync(join(dir, 'metadata.json'))) continue;
    const output = join(dir, 'solution.md');
    if (existsSync(output) && readFileSync(output, 'utf8').trim()) { existing++; continue; }
    try {
      const javaFile = ['Solution.java', 'Marker.java'].map(name => join(dir, name)).find(existsSync);
      if (!javaFile) throw new Error('Missing Java reference');
      const notesFile = join(dir, 'walkthrough-notes.json');
      const notes = existsSync(notesFile)
        ? JSON.parse(readFileSync(notesFile, 'utf8'))
        : JSON.parse(readFileSync(join(dir, 'metadata.json'), 'utf8')).walkthrough;
      if (!notes || !['approach', 'time', 'space'].every(key => typeof notes[key] === 'string' && notes[key].trim())) {
        throw new Error('Provide walkthrough-notes.json with approach, time and space');
      }
      const java = extractJava(readFileSync(javaFile, 'utf8'));
      const content = `## Approach\n\n${notes.approach}\n\n## Java Solution\n\n\`\`\`java\n${java}\n\`\`\`\n\n## Complexity Analysis\n\n- Time: ${notes.time}\n- Space: ${notes.space}\n`;
      if (!dryRun) writeFileSync(output, content, 'utf8');
      generated++;
      console.log(`${dryRun ? 'Would write' : 'Wrote'} ${output}`);
    } catch (error) {
      failed++;
      console.error(`${dir}: ${error.message}`);
    }
  }
}
console.log(`Existing: ${existing}; ${dryRun ? 'planned' : 'generated'}: ${generated}; failed: ${failed}`);
if (failed) process.exitCode = 1;
