import { afterEach, describe, expect, it } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { startBackupExport, appendBackupExport, finishBackupExport, cancelBackupExport } from './driveBackupExport';

const ids: string[] = [];
const dirs: string[] = [];
afterEach(async () => {
    for (const id of ids.splice(0)) await cancelBackupExport(id);
    for (const dir of dirs.splice(0)) await fs.rm(dir, { recursive: true, force: true });
});

describe('desktop backup export', () => {
    it('writes ordered chunks without overwriting an existing download', async () => {
        const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'cojudge-export-test-'));
        dirs.push(dir);
        const filename = 'cojudge-backup-2026-12-29.json';
        await fs.writeFile(path.join(dir, filename), 'existing');
        const id = await startBackupExport(filename);
        ids.push(id);
        await appendBackupExport(id, 0, new TextEncoder().encode('{"value":'));
        await expect(appendBackupExport(id, 0, new Uint8Array([1]))).rejects.toThrow('session');
        await appendBackupExport(id, 1, new TextEncoder().encode('"π"}'));
        const result = await finishBackupExport(id, dir);
        expect(result).not.toBe(path.join(dir, filename));
        expect(await fs.readFile(result, 'utf8')).toBe('{"value":"π"}');
        expect(await fs.readFile(path.join(dir, filename), 'utf8')).toBe('existing');
    });

    it('rejects paths and cancelled sessions', async () => {
        await expect(startBackupExport('../private.json')).rejects.toThrow('filename');
        const id = await startBackupExport('cojudge-backup-test.json');
        ids.push(id);
        await cancelBackupExport(id);
        await expect(appendBackupExport(id, 0, new Uint8Array([1]))).rejects.toThrow('session');
    });
});
