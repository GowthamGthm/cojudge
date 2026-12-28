import fs from 'node:fs';
import path from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { extractJava } from './java-reference.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
const plugins = process.env.COJUDGE_PLUGINS_DIR ||
  path.join(process.env.COJUDGE_CONTENT_DIR || process.env.COJUDGE_HOME || path.join(homedir(), 'cojudge'), 'plugins');
const roots = [path.join(repo, 'problems')];
if (fs.existsSync(plugins)) for (const entry of fs.readdirSync(plugins, { withFileTypes: true })) {
  const root = path.join(plugins, entry.name, 'problems');
  if (entry.isDirectory() && fs.existsSync(root)) roots.push(root);
}
const temp = fs.mkdtempSync(path.join(repo, '.java-audit-'));
const stubs = {
  ListNode: 'class ListNode { int val; ListNode next; ListNode() {} ListNode(int v) {val=v;} ListNode(int v,ListNode n){val=v;next=n;} }',
  TreeNode: 'class TreeNode { int val; TreeNode left,right; TreeNode() {} TreeNode(int v){val=v;} TreeNode(int v,TreeNode l,TreeNode r){val=v;left=l;right=r;} }',
  GraphNode: 'class GraphNode { int val; java.util.List<GraphNode> neighbors = new java.util.ArrayList<>(); GraphNode() {} GraphNode(int v){val=v;} GraphNode(int v,java.util.List<GraphNode> n){val=v;neighbors=n;} }'
};
let total = 0, failures = 0, files = [];
function compile() {
  if (!files.length) return;
  const result = spawnSync('javac', ['-proc:none', '-Xmaxerrs', '200', '-d', path.join(temp, 'out'), ...files], {
    encoding: 'utf8', maxBuffer: 16 * 1024 * 1024
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    failures++;
    console.error(result.stderr);
  }
  files = [];
}
try {
  fs.mkdirSync(path.join(temp, 'out'));
  for (const root of roots) for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const dir = path.join(root, entry.name);
    if (!entry.isDirectory() || !fs.existsSync(path.join(dir, 'metadata.json'))) continue;
    const ref = ['Solution.java', 'Marker.java'].map(f => path.join(dir, f)).find(fs.existsSync);
    if (!ref) throw new Error('Missing reference: ' + dir);
    let code = extractJava(fs.readFileSync(ref, 'utf8'));
    for (const [name, stub] of Object.entries(stubs)) {
      if (new RegExp('\\b' + name + '\\b').test(code) && !new RegExp('\\bclass\\s+' + name + '\\b').test(code)) code += '\n' + stub;
    }
    const folder = path.join(temp, 'p' + total);
    fs.mkdirSync(folder);
    const file = path.join(folder, /public class Main\b/.test(code) ? 'Main.java' : 'Solution.java');
    fs.writeFileSync(file, 'package p' + total + ';\n' + code);
    files.push(file);
    total++;
    if (files.length === 40) compile();
  }
  compile();
  console.log(`Compiled ${total} references, ${failures} failing batches`);
  if (failures) process.exitCode = 1;
} finally {
  if (path.dirname(temp) !== path.resolve(repo) || !path.basename(temp).startsWith('.java-audit-')) throw new Error('Unexpected temporary path');
  fs.rmSync(temp, { recursive: true, force: true });
}
