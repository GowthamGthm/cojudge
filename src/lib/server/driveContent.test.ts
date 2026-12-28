import { afterEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { restoreDriveContent } from './driveContent';

describe('Drive content restore', () => {
    let root: string | undefined;
    afterEach(async () => {
        vi.unstubAllEnvs();
        if (root) await fs.rm(root, { recursive: true, force: true });
        root = undefined;
    });

    it('writes allowed content and rejects traversal before writing', async () => {
        root = await fs.mkdtemp(path.join(os.tmpdir(), 'cojudge-drive-test-'));
        vi.stubEnv('COJUDGE_CONTENT_DIR', root);
        const text = Buffer.from('hello').toString('base64');
        await expect(restoreDriveContent({ 'problems/demo/statement.md': text, '../bad.md': text })).rejects.toThrow();
        await expect(fs.readFile(path.join(root, 'problems/demo/statement.md'))).rejects.toThrow();
        await restoreDriveContent({ 'problems/demo/statement.md': text });
        expect(await fs.readFile(path.join(root, 'problems/demo/statement.md'), 'utf8')).toBe('hello');
    });
});
