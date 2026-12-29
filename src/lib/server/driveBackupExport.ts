import { constants } from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const MAX_BYTES = 256 * 1024 * 1024;
export const EXPORT_CHUNK_BYTES = 192 * 1024;
type Session = { dir: string; filename: string; index: number; size: number; updated: number; busy: boolean };
const sessions = new Map<string, Session>();

async function expireSessions() {
    for (const [id, session] of sessions) {
        if (!session.busy && Date.now() - session.updated > 30 * 60 * 1000) {
            sessions.delete(id);
            await fs.rm(session.dir, { recursive: true, force: true });
        }
    }
}

export async function startBackupExport(filename: string): Promise<string> {
    await expireSessions();
    if (!/^cojudge-backup-[0-9A-Za-z-]+\.json$/.test(filename) || filename.length > 160)
        throw new Error('Invalid backup filename.');
    if (sessions.size >= 4) throw new Error('Too many backup downloads are in progress.');
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'cojudge-backup-export-'));
    const id = randomUUID();
    sessions.set(id, { dir, filename, index: 0, size: 0, updated: Date.now(), busy: false });
    return id;
}

export async function appendBackupExport(id: string, index: number, chunk: Uint8Array) {
    const session = sessions.get(id);
    if (!session || session.busy || index !== session.index) throw new Error('Invalid backup download session.');
    if (!chunk.length || chunk.length > EXPORT_CHUNK_BYTES || session.size + chunk.length > MAX_BYTES)
        throw new Error('Backup download exceeds the size limit.');
    session.busy = true;
    try {
        await fs.appendFile(path.join(session.dir, 'backup'), chunk);
        session.index++;
        session.size += chunk.length;
        session.updated = Date.now();
    } finally { session.busy = false; }
}

export async function finishBackupExport(id: string, downloads = path.join(os.homedir(), 'Downloads')): Promise<string> {
    const session = sessions.get(id);
    if (!session || session.busy || !session.size) throw new Error('Invalid backup download session.');
    session.busy = true;
    try {
        let targetDir = downloads;
        try { await fs.access(targetDir); } catch { targetDir = os.homedir(); }
        const stem = path.basename(session.filename, '.json');
        for (let i = 0; i < 10000; i++) {
            const target = path.join(targetDir, stem + (i ? '-' + i : '') + '.json');
            try {
                await fs.copyFile(path.join(session.dir, 'backup'), target, constants.COPYFILE_EXCL);
                sessions.delete(id);
                await fs.rm(session.dir, { recursive: true, force: true });
                return target;
            } catch (error) {
                if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
            }
        }
        throw new Error('Could not allocate a backup filename.');
    } finally { session.busy = false; }
}

export async function cancelBackupExport(id: string) {
    const session = sessions.get(id);
    if (!session || session.busy) return;
    sessions.delete(id);
    await fs.rm(session.dir, { recursive: true, force: true });
}
