import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

function root() {
  const home = process.env.COJUDGE_CONTENT_DIR?.trim() || process.env.COJUDGE_HOME?.trim() || path.join(os.homedir(), 'cojudge');
  return path.join(path.resolve(home), 'solution-overrides');
}

/** @param {unknown} value */
function validPart(value) { return typeof value === 'string' && /^[a-z0-9][a-z0-9_-]*$/i.test(value); }

/** @param {string} pluginId @param {string} slug */
export function solutionOverridePath(pluginId, slug) {
  if (!validPart(pluginId) || !validPart(slug)) throw new Error('Invalid solution override id.');
  return path.join(root(), pluginId, slug, 'solution.md');
}

// Keep a durable copy outside the replaceable plugin directory before removing it.
// Existing overrides are authoritative and are never overwritten by an upgrade.
/** @param {string} pluginId @param {string} pluginDir */
export function preservePluginSolutions(pluginId, pluginDir) {
  if (!validPart(pluginId)) throw new Error('Invalid plugin id.');
  const problems = path.join(pluginDir, 'problems');
  if (!fs.existsSync(problems)) return 0;
  let saved = 0;
  for (const entry of fs.readdirSync(problems, { withFileTypes: true })) {
    if (!entry.isDirectory() || !validPart(entry.name)) continue;
    const source = path.join(problems, entry.name, 'solution.md');
    if (!fs.existsSync(source)) continue;
    const text = fs.readFileSync(source, 'utf8');
    if (!/^## Java Solution\s*$/m.test(text)) continue;
    const dest = solutionOverridePath(pluginId, entry.name);
    if (fs.existsSync(dest)) continue;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, text, { flag: 'wx' });
    saved++;
  }
  return saved;
}

/** @param {string} text */
function javaSection(text) {
  const match = /^## Java Solution[ \t]*\r?$/m.exec(text);
  if (!match) return null;
  const tail = text.slice(match.index + match[0].length);
  const next = /^## /m.exec(tail);
  const end = next ? match.index + match[0].length + next.index : text.length;
  return { start: match.index, end, text: text.slice(match.index, end).trimEnd() };
}

// Preserve the current upstream walkthrough and replace only its Java section.
/** @param {string | null} base @param {string} override */
export function withJavaOverride(base, override) {
  const saved = javaSection(override);
  if (!saved) return base || null;
  if (!base) return override;
  const existing = javaSection(base);
  if (!existing) return base.trimEnd() + '\n\n' + saved.text + '\n';
  return base.slice(0, existing.start) + saved.text + '\n\n' + base.slice(existing.end);
}

/** @param {string} pluginId @param {string} slug */
export function readJavaOverride(pluginId, slug) {
  try { return fs.readFileSync(solutionOverridePath(pluginId, slug), 'utf8'); }
  catch (error) { if (/** @type {NodeJS.ErrnoException} */ (error).code === 'ENOENT') return null; throw error; }
}
