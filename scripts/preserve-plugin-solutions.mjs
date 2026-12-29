import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { preservePluginSolutions } from '../bin/lib/solutionOverrides.js';

const content = process.env.COJUDGE_CONTENT_DIR?.trim() || process.env.COJUDGE_HOME?.trim() || path.join(os.homedir(), 'cojudge');
const plugins = path.resolve(process.env.COJUDGE_PLUGINS_DIR?.trim() || path.join(content, 'plugins'));
if (!fs.existsSync(plugins)) {
  console.log('No installed plugins found at ' + plugins);
} else {
  for (const entry of fs.readdirSync(plugins, { withFileTypes: true })) {
    if (!entry.isDirectory() || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(entry.name)) continue;
    const dir = path.join(plugins, entry.name);
    if (!fs.existsSync(path.join(dir, 'cojudge-plugin.json'))) continue;
    console.log(`${entry.name}: ${preservePluginSolutions(entry.name, dir)} new solution overrides`);
  }
}
