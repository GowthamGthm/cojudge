import { afterEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { preservePluginSolutions, readJavaOverride, solutionOverridePath, withJavaOverride } from '../../../bin/lib/solutionOverrides.js';

describe('plugin solution overrides', () => {
    let root: string | undefined;
    afterEach(() => {
        vi.unstubAllEnvs();
        if (root) fs.rmSync(root, { recursive: true, force: true });
    });
    it('keeps Java outside the plugin and uses updated upstream text', () => {
        root = fs.mkdtempSync(path.join(os.tmpdir(), 'cojudge-overrides-'));
        vi.stubEnv('COJUDGE_CONTENT_DIR', root);
        const plugin = path.join(root, 'plugins', 'demo');
        const problem = path.join(plugin, 'problems', 'two-sum');
        fs.mkdirSync(problem, { recursive: true });
        const original = '## Approach\nOld\n\n## Java Solution\n```java\nclass Solution {}\n```\n';
        fs.writeFileSync(path.join(problem, 'solution.md'), original);
        expect(preservePluginSolutions('demo', plugin)).toBe(1);
        fs.rmSync(plugin, { recursive: true });
        expect(fs.existsSync(solutionOverridePath('demo', 'two-sum'))).toBe(true);
        const saved = readJavaOverride('demo', 'two-sum')!;
        const merged = withJavaOverride('## Approach\nNew\n\n## Implementation\n```python\npass\n```\n', saved)!;
        expect(merged).toContain('New');
        expect(merged).toContain('```python');
        expect(merged).toContain('class Solution');
        expect(withJavaOverride('## Java Solution\nold\n## Notes\nkeep', saved)).toContain('## Notes\nkeep');
        expect(() => solutionOverridePath('../bad', 'two-sum')).toThrow();
    });
});
