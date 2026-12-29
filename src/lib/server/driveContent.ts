import fs from 'node:fs/promises';
import { watch, type FSWatcher } from 'node:fs';
import path from 'node:path';
import { getContentRoot, getBundledProblemsDir, getBundledCoursesDir, getProblemSource, getCourseSource } from './contentPaths';

export type DriveContent = Record<string, string>;
const segment = /^[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*$/;
const allowed = /\.(?:json|md|java|py|cpp|h|hpp|txt|png|jpe?g|gif|webp|svg|cs|go|rs|ts|php)$/i;
const limit = 30 * 1024 * 1024;
const tracked = new Set(['metadata.json', 'statement.md', 'official-tests.json', 'Marker.java', 'solution.md', 'courseinfo.json']);

function validName(name: string): boolean {
    const parts = name.split('/');
    if (parts[0] === 'solution-overrides') {
        return parts.length === 4 && /^[a-z0-9][a-z0-9_-]*$/i.test(parts[1]) &&
            /^[a-z0-9][a-z0-9_-]*$/i.test(parts[2]) && parts[3] === 'solution.md';
    }
    return parts.length >= 3 && (parts[0] === 'problems' || parts[0] === 'courses')
        && parts.every((part) => segment.test(part)) && allowed.test(parts.at(-1)!);
}

// Reject symlinks at every existing path component, including the content root.
async function safePath(relative: string): Promise<string> {
    if (!validName(relative)) throw new Error('Invalid content path.');
    const root = getContentRoot();
    let target = root;
    for (const part of ['', ...relative.split('/')]) {
        if (part) target = path.join(target, part);
        try {
            if ((await fs.lstat(target)).isSymbolicLink()) throw new Error('Symbolic links are not supported.');
        } catch (error) {
            if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
        }
    }
    return target;
}

async function scanDriveContent(): Promise<DriveContent> {
    const result: DriveContent = {};
    let total = 0;
    async function hasExtraChanges(user: string, bundled: string, top = true): Promise<boolean> {
        const entries = await fs.readdir(user, { withFileTypes: true });
        for (const entry of entries) {
            if (!segment.test(entry.name) || entry.isSymbolicLink()) continue;
            const userFile = path.join(user, entry.name);
            const baseFile = path.join(bundled, entry.name);
            if (entry.isDirectory()) {
                if (await hasExtraChanges(userFile, baseFile, false)) return true;
            } else if (entry.isFile() && allowed.test(entry.name) && !(top && tracked.has(entry.name))) {
                try {
                    const [a, b] = await Promise.all([fs.readFile(userFile), fs.readFile(baseFile)]);
                    if (!a.equals(b)) return true;
                } catch (error) {
                    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return true;
                    throw error;
                }
            }
        }
        return false;
    }
    async function visit(relative: string) {
        const dir = path.join(getContentRoot(), ...relative.split('/'));
        const entries = await fs.readdir(dir, { withFileTypes: true });
        for (const entry of entries) {
            const name = relative + '/' + entry.name;
            if (!segment.test(entry.name) || entry.isSymbolicLink()) continue;
            if (entry.isDirectory()) await visit(name);
            else if (entry.isFile() && validName(name)) {
                const bytes = await fs.readFile(await safePath(name));
                total += bytes.length;
                if (total > limit) throw new Error('Custom content exceeds the 30 MB backup limit.');
                result[name] = bytes.toString('base64');
            }
        }
    }
    for (const kind of ['problems', 'courses'] as const) {
        const root = path.join(getContentRoot(), kind);
        let dirs;
        try { dirs = await fs.readdir(root, { withFileTypes: true }); }
        catch (error) {
            if ((error as NodeJS.ErrnoException).code === 'ENOENT') continue;
            throw error;
        }
        const candidates = dirs.filter((dir) => dir.isDirectory() && segment.test(dir.name));
        for (let i = 0; i < candidates.length; i += 24) {
            const batch = candidates.slice(i, i + 24);
            const sources = await Promise.all(batch.map((dir) =>
                kind === 'problems' ? getProblemSource(dir.name) : getCourseSource(dir.name)));
            for (let j = 0; j < batch.length; j++) {
                const name = batch[j].name;
                const base = kind === 'problems' ? getBundledProblemsDir() : getBundledCoursesDir();
                if (sources[j] !== 'bundled' || await hasExtraChanges(path.join(root, name), path.join(base, name))) {
                    await visit(kind + '/' + name);
                }
            }
        }
    }
    try { await visit('solution-overrides'); }
    catch (error) { if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error; }
    return result;
}

let watchedRoot = '';
let watcher: FSWatcher | undefined;
let cached: Promise<DriveContent> | undefined;

export function readDriveContent(): Promise<DriveContent> {
    const root = getContentRoot();
    if (root !== watchedRoot || !watcher) {
        watcher?.close();
        watcher = undefined;
        cached = undefined;
        watchedRoot = root;
        try {
            watcher = watch(root, { recursive: true, persistent: false }, (_event, filename) => {
                if (!filename || /^(problems|courses|solution-overrides)(?:[\\/]|$)/i.test(filename.toString())) cached = undefined;
            });
            watcher.on('error', () => { watcher?.close(); watcher = undefined; cached = undefined; });
        } catch {
            // If watching is unavailable, scan on each request.
        }
    }
    if (!watcher) return scanDriveContent();
    if (!cached) {
        const loading = scanDriveContent();
        cached = loading;
        void loading.catch(() => { if (cached === loading) cached = undefined; });
    }
    return cached;
}

export async function restoreDriveContent(content: DriveContent): Promise<void> {
    let total = 0;
    const files: Array<[string, Buffer]> = [];
    for (const [name, value] of Object.entries(content)) {
        if (typeof value !== 'string' || value.length > limit * 2) throw new Error('Invalid content.');
        const target = await safePath(name);
        const bytes = Buffer.from(value, 'base64');
        if (bytes.toString('base64') !== value) throw new Error('Invalid content encoding.');
        total += bytes.length;
        if (total > limit) throw new Error('Custom content exceeds the 30 MB backup limit.');
        files.push([target, bytes]);
    }
    for (const [target, bytes] of files) {
        await fs.mkdir(path.dirname(target), { recursive: true });
        await fs.writeFile(target, bytes);
    }
    cached = undefined;
}
