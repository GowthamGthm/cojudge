import { writable, get } from 'svelte/store';
import { requestDriveAccessToken, savedDriveAccessToken } from '$lib/firebase';
import {
    collectProgressData, serializeProgressData, hashProgress, isMeaningfulProgress,
    CLOUD_FLUSH_EVENT, isCloudRestoreInProgress, isProgressStorageKey, type ProgressData
} from '$lib/progressBackup';
import { applyProgressData } from '$lib/progressBackupClient';
import { getAllPastedImages, importPastedImages, PASTED_IMAGES_KEY, extractPastedImages, findPastedImageLinks, parsePastedImageLink } from '$lib/utils/imageStore';
import { sealDriveBackup, openDriveBackup } from '$lib/driveBackupCrypto';
import { recoveryCopies, saveRecovery } from '$lib/driveRecovery';
import { readBackgroundBackup, restoreBackgroundBackup } from '$lib/stores/backgroundImage';
import { backupItems, mergeBackupFile, type BackupSelection, type BackupSnapshot } from '$lib/driveBackupView';
import { isDesktopRuntime } from '$lib/firebaseSettings';

type Revision = { id: string; name: string; createdTime: string };
type Snapshot = BackupSnapshot & { data: ProgressData };
type State = {
    connected: boolean; locked: boolean; email: string; busy: boolean; auto: boolean; lastBackup: number | null;
    message: string; conflict: boolean; history: Revision[];
};
const PREF = 'cojudge-drive-auto';
const BASE = 'cojudge-drive-base:';
const initial: State = { connected: false, locked: false, email: '', busy: false, auto: false, lastBackup: null, message: '', conflict: false, history: [] };
export const driveState = writable<State>(initial);
let token = '';
let expires = 0;
let passphrase = '';
let timer: ReturnType<typeof setInterval> | undefined;
let running = false;
let lastContent: Record<string, string> = {};
let lastRemoteEncrypted = false;
const api = 'https://www.googleapis.com/drive/v3/files';
const upload = 'https://www.googleapis.com/upload/drive/v3/files';
const prefix = 'cojudge-backup-';
const update = (patch: Partial<State>) => driveState.update((state) => ({ ...state, ...patch }));
const message = (error: unknown) => error instanceof Error ? error.message : String(error);

async function driveFetch(url: string, options: RequestInit = {}) {
    if (!token || Date.now() >= expires) {
        const refreshed = token ? await savedDriveAccessToken('resume').catch(() => '') : '';
        if (!refreshed) {
            token = '';
            update({ connected: false, locked: false });
            throw new Error('Drive session expired. Connect again to continue.');
        }
        token = refreshed;
        expires = Date.now() + 45 * 60 * 1000;
    }
    const headers = new Headers(options.headers);
    headers.set('Authorization', 'Bearer ' + token);
    const response = await fetch(url, { ...options, headers });
    if (response.status === 401) {
        token = '';
        update({ connected: false });
        throw new Error('Drive session expired. Connect again to continue.');
    }
    if (!response.ok && response.status !== 308) throw new Error('Google Drive request failed (' + response.status + ').');
    return response;
}

async function list(): Promise<Revision[]> {
    const query = new URLSearchParams({
        spaces: 'appDataFolder', q: "trashed = false and name contains 'cojudge-backup-'",
        fields: 'nextPageToken,files(id,name,createdTime)', orderBy: 'createdTime desc', pageSize: '100'
    });
    const result: Revision[] = [];
    do {
        const response = await driveFetch(api + '?' + query);
        const page = await response.json();
        result.push(...(page.files ?? []).filter((f: Revision) => f.name.startsWith(prefix)));
        if (page.nextPageToken) query.set('pageToken', page.nextPageToken);
        else break;
    } while (true);
    update({ history: result });
    return result;
}

async function backupEnvelope(revision: Revision): Promise<string> {
    const response = await driveFetch(api + '/' + encodeURIComponent(revision.id) + '?alt=media');
    return response.text();
}

async function decodeSnapshot(envelope: string): Promise<Snapshot> {
    const parsed = JSON.parse(await openDriveBackup(envelope, passphrase));
    if (parsed?.version !== 1 || !parsed.data || typeof parsed.data !== 'object' ||
        Array.isArray(parsed.data) || !parsed.content || typeof parsed.content !== 'object' ||
        Array.isArray(parsed.content)) throw new Error('Invalid Drive backup.');
    return parsed;
}

async function download(revision: Revision): Promise<Snapshot> {
    const envelope = await backupEnvelope(revision);
    lastRemoteEncrypted = typeof JSON.parse(envelope).ciphertext === 'string';
    return decodeSnapshot(envelope);
}

function revisionById(id: string): Revision {
    const revision = get(driveState).history.find((item) => item.id === id);
    if (!revision) throw new Error('Backup version not found.');
    return revision;
}

// Reading a preview never changes local progress or the Drive backup.
export async function previewDriveBackup(id: string) {
    const value = await decodeSnapshot(await backupEnvelope(revisionById(id)));
    return { items: backupItems(value), sections: Object.keys(value.data).sort() };
}

export async function downloadDriveBackup(id: string, readable = false): Promise<string> {
    const revision = revisionById(id);
    const envelope = await backupEnvelope(revision);
    const text = readable ? JSON.stringify(await decodeSnapshot(envelope), null, 2) : envelope;
    const filename = 'cojudge-backup-' + new Date(revision.createdTime).toISOString().replace(/[:.]/g, '-') +
        (readable ? '-readable' : '') + '.json';
    if (isDesktopRuntime()) {
        async function send(action: string, data: Record<string, string>) {
            const response = await fetch('/api/drive-backup-export', {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, ...data })
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error || 'Could not save the backup file.');
            return result;
        }
        const { id } = await send('start', { filename });
        try {
            const blob = new Blob([text], { type: 'application/json' });
            const size = 192 * 1024;
            for (let offset = 0, index = 0; offset < blob.size; offset += size, index++) {
                const response = await fetch('/api/drive-backup-export?' + new URLSearchParams({ id, index: String(index) }), {
                    method: 'PUT', body: blob.slice(offset, offset + size)
                });
                if (!response.ok) throw new Error('Could not save the backup file.');
            }
            return (await send('finish', { id })).filePath;
        } catch (error) {
            await send('cancel', { id }).catch(() => undefined);
            throw error;
        }
    }
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return filename;
}

async function snapshot(refreshContent: boolean): Promise<Snapshot> {
    if (isCloudRestoreInProgress()) throw new Error('A restore is in progress.');
    window.dispatchEvent(new Event(CLOUD_FLUSH_EVENT));
    const data = collectProgressData(localStorage);
    const images = await getAllPastedImages();
    if (Object.keys(images).length) data[PASTED_IMAGES_KEY] = images;
    if (refreshContent) {
        const response = await fetch('/api/drive-content');
        if (!response.ok) throw new Error('Could not back up custom content. Check exam mode and try again.');
        const body = await response.json();
        lastContent = body.content;
    }
    const background = await readBackgroundBackup();
    return { version: 1, data, content: refreshContent ? lastContent : {}, background };
}

async function checksum(value: Snapshot) {
    return hashProgress(serializeProgressData(value));
}
async function saveLocalRecovery(refreshContent = false) {
    const value = await snapshot(refreshContent);
    await saveRecovery(value, await checksum(value));
}
function baseKey() { return BASE + encodeURIComponent(get(driveState).email.toLowerCase()); }
function saveBase(id: string, hash: string) {
    localStorage.setItem(baseKey(), JSON.stringify({ id, hash }));
}
function readBase(): { id: string; hash: string } | null {
    try { return JSON.parse(localStorage.getItem(baseKey()) || 'null'); } catch { return null; }
}

async function applySnapshot(value: Snapshot, selection?: BackupSelection) {
    if (selection) {
        if (selection.kind === 'content') {
            const content = Object.fromEntries(Object.entries(value.content)
                .filter(([name]) => name === selection.id || name.startsWith(selection.id + '/')));
            await restoreReferencedImages(value, Object.values(content).join('\n'));
            await restoreContent(content);
        } else {
            const key = selection.kind === 'solution' ? 'solutions' : 'files';
            const incoming = value.data[key] as Record<string, unknown> | undefined;
            if (!incoming || !(selection.id in incoming)) throw new Error('Selected item is missing.');
            const existing = JSON.parse(localStorage.getItem(key) || '{}');
            const restored = selection.kind === 'file' && selection.fileId
                ? mergeBackupFile(existing[selection.id], incoming[selection.id], selection.fileId)
                : incoming[selection.id];
            const item = backupItems(value).find((entry) => entry.kind === selection.kind && entry.id === selection.id &&
                (selection.kind !== 'file' || (entry.kind === 'file' && entry.fileId === selection.fileId)));
            await restoreReferencedImages(value, item?.text ?? '');
            applyProgressData({ [key]: { ...existing, [selection.id]: restored } });
        }
        return;
    }
    // A recovery copy is saved before this operation.
    const images = extractPastedImages(value.data);
    if (images) await importPastedImages(images);
    if (Object.keys(value.content).length) await restoreContent(value.content);
    if ('background' in value) await restoreBackgroundBackup(value.background ?? null);
    const data = { ...value.data };
    delete data[PASTED_IMAGES_KEY];
    applyProgressData(data);
    const removed: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && isProgressStorageKey(key) && !(key in data)) removed.push(key);
    }
    for (const key of removed) localStorage.removeItem(key);
}

async function restoreReferencedImages(value: Snapshot, text: string) {
    const images = extractPastedImages(value.data);
    if (!images) return;
    const selected: Record<string, string> = {};
    for (const link of findPastedImageLinks(text)) {
        const id = parsePastedImageLink(link);
        if (id && images[id]) selected[id] = images[id];
    }
    if (Object.keys(selected).length) await importPastedImages(selected);
}

async function restoreContent(content: Record<string, string>) {
    const response = await fetch('/api/drive-content', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content })
    });
    if (!response.ok) throw new Error('Could not restore custom content.');
}

async function exclusive(work: () => Promise<void>) {
    if (running) return;
    running = true;
    update({ busy: true, message: '' });
    try {
        if (navigator.locks) {
            await navigator.locks.request('cojudge-drive-backup', { ifAvailable: true }, async (lock) => {
                if (!lock) throw new Error('Drive backup is running in another window.');
                await work();
            });
        } else await work();
    }
    catch (error) { update({ message: message(error) }); }
    finally { running = false; update({ busy: false }); }
}

async function uploadSnapshot(value: Snapshot, hash: string) {
    const text = await sealDriveBackup(JSON.stringify(value), passphrase);
    const boundary = 'cojudge_' + crypto.randomUUID();
    const metadata = { name: prefix + Date.now() + '-' + crypto.randomUUID() + '.json', parents: ['appDataFolder'], mimeType: 'application/json' };
    const body = new Blob([
        '--' + boundary + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify(metadata) +
        '\r\n--' + boundary + '\r\nContent-Type: application/json\r\n\r\n',
        text, '\r\n--' + boundary + '--'
    ]);
    let response: Response;
    if (body.size <= 5 * 1024 * 1024) {
        response = await driveFetch(upload + '?uploadType=multipart&fields=id,name,createdTime', {
            method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + boundary }, body
        });
    } else {
        const start = await driveFetch(upload + '?uploadType=resumable&fields=id,name,createdTime', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Upload-Content-Type': 'application/json' },
            body: JSON.stringify(metadata)
        });
        const location = start.headers.get('Location');
        if (!location || !/^https:\/\/(?:[a-z0-9-]+\.)*googleapis\.com\//i.test(location)) {
            throw new Error('Google Drive did not return a valid upload session.');
        }
        const data = new Blob([text], { type: 'application/json' });
        let offset = 0;
        let result: Response | undefined;
        while (offset < data.size) {
            const end = Math.min(offset + 1024 * 1024, data.size);
            result = await driveFetch(location, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Content-Range': `bytes ${offset}-${end - 1}/${data.size}` },
                body: data.slice(offset, end)
            });
            if (result.status !== 308) break;
            const acknowledged = /bytes=0-(\d+)/.exec(result.headers.get('Range') ?? '');
            const next = acknowledged ? Number(acknowledged[1]) + 1 : end;
            if (next <= offset || next > end) throw new Error('Drive upload did not advance.');
            offset = next;
        }
        if (!result || result.status === 308) throw new Error('Drive upload was incomplete. Try again.');
        response = result;
    }
    const revision: Revision = await response.json();
    saveBase(revision.id, hash);
    update({ lastBackup: Date.now(), conflict: false, message: 'Backup saved.' });
    const history = await list();
    // Keep the newest ten snapshots belonging to Cojudge.
    for (const old of history.slice(10)) {
        try { await driveFetch(api + '/' + encodeURIComponent(old.id), { method: 'DELETE' }); } catch { break; }
    }
    if (history.length > 10) await list();
}

async function reconcile(manual: boolean) {
    const history = await list();
    const latest = history[0];
    const local = await snapshot(true);
    const hash = await checksum(local);
    const base = readBase();
    if (!latest) { await uploadSnapshot(local, hash); return; }
    const remote = await download(latest);
    const remoteHash = await checksum(remote);
    if (hash === remoteHash) {
        if (passphrase && !lastRemoteEncrypted) {
            await uploadSnapshot(local, hash);
            return;
        }
        saveBase(latest.id, hash);
        update({ conflict: false, lastBackup: Date.now(), message: manual ? 'Backup is up to date.' : '' });
        return;
    }
    if (base && base.hash === remoteHash) {
        await uploadSnapshot(local, hash);
        return;
    }
    const empty = !isMeaningfulProgress(local.data) && Object.keys(local.content).length === 0;
    if (empty || (base && base.hash === hash)) {
        await saveRecovery(local, hash);
        await applySnapshot(remote);
        saveBase(latest.id, remoteHash);
        update({ conflict: false, message: 'Drive backup restored. Reloading…' });
        window.location.reload();
        return;
    }
    update({ conflict: true, message: 'Local and Drive data differ. Choose which copy to keep.' });
}

export function connectDrive(secret: string) {
    return exclusive(async () => {
        passphrase = secret;
        if (!get(driveState).locked || !token) {
            token = await requestDriveAccessToken();
            expires = Date.now() + 45 * 60 * 1000;
        }
        const response = await driveFetch('https://www.googleapis.com/oauth2/v3/userinfo');
        const user = await response.json();
        if (typeof user.email !== 'string') throw new Error('Google did not return an account email.');
        update({ connected: true, locked: false, email: user.email, auto: localStorage.getItem(PREF) !== 'false' });
        if (localStorage.getItem(PREF) === null) localStorage.setItem(PREF, 'true');
        localStorage.setItem('cojudge-drive-linked', 'true');
        localStorage.setItem('cojudge-drive-encrypted', String(Boolean(secret)));
        try {
            await reconcile(true);
        } catch (error) {
            update({ connected: false, locked: Boolean(token) });
            throw error;
        }
    });
}

export function disconnectDrive() {
    token = ''; expires = 0; passphrase = ''; lastContent = {};
    localStorage.removeItem('cojudge-drive-linked');
    localStorage.removeItem('cojudge-drive-encrypted');
    void savedDriveAccessToken('forget').catch(() => undefined);
    update({ ...initial, auto: localStorage.getItem(PREF) === 'true' });
}
export function setDriveAuto(enabled: boolean) {
    localStorage.setItem(PREF, String(enabled));
    update({ auto: enabled });
}
export function backupToDrive() { return exclusive(() => reconcile(true)); }

export async function driveRestoreItems(id: string) {
    const revision = get(driveState).history.find((item) => item.id === id);
    if (!revision) throw new Error('Backup version not found.');
    const value = await download(revision);
    return [
        ...Object.keys((value.data.solutions ?? {}) as object).map((key) => ({ kind: 'solution' as const, id: key })),
        ...Object.keys((value.data.files ?? {}) as object).map((key) => ({ kind: 'file' as const, id: key })),
        ...[...new Set(Object.keys(value.content).map((key) => key.split('/').slice(0, 2).join('/')))]
            .map((key) => ({ kind: 'content' as const, id: key }))
    ];
}

export function restoreFromDrive(id: string, selection?: BackupSelection) {
    return restoreSelectedFromDrive(id, selection ? [selection] : undefined);
}

export function restoreSelectedFromDrive(id: string, selections?: BackupSelection[]) {
    return exclusive(async () => {
        const revision = get(driveState).history.find((item) => item.id === id);
        if (!revision) throw new Error('Backup version not found.');
        const value = await download(revision);
        if (selections && !selections.length) throw new Error('Choose at least one item to restore.');
        await saveLocalRecovery(Object.keys(value.content).length > 0);
        if (selections) {
            for (const selection of selections) await applySnapshot(value, selection);
        } else {
            await applySnapshot(value);
            saveBase(id, await checksum(value));
        }
        update({ conflict: false, message: 'Restored. Reloading…' });
        window.location.reload();
    });
}

export async function localRecoveryHistory() {
    return (await recoveryCopies<Snapshot>()).map(({ id }) => id);
}

export function restoreLocalRecovery(id: number) {
    return exclusive(async () => {
        const copy = (await recoveryCopies<Snapshot>()).find((item) => item.id === id);
        if (!copy) throw new Error('Local recovery copy not found.');
        // Keep the current working copy before replacing it.
        const current = await snapshot(Object.keys(copy.value.content).length > 0);
        await saveRecovery(current, await checksum(current));
        await applySnapshot(copy.value);
        update({ message: 'Local recovery restored. Reloading…' });
        window.location.reload();
    });
}

export function keepLocalOnDrive() {
    return exclusive(async () => {
        const local = await snapshot(true);
        await uploadSnapshot(local, await checksum(local));
    });
}

// The offline queue is the local working copy. Reconcile after reconnect and periodically.
export function startDriveBackup() {
    update({ auto: localStorage.getItem(PREF) === 'true' });
    const resume = () => {
        if (localStorage.getItem('cojudge-drive-linked') !== 'true' || token || running) return;
        void exclusive(async () => {
            const saved = await savedDriveAccessToken('resume');
            if (!saved) return;
            token = saved;
            expires = Date.now() + 45 * 60 * 1000;
            if (localStorage.getItem('cojudge-drive-encrypted') === 'true') {
                update({ locked: true, message: 'Enter your backup passphrase to unlock Drive.' });
                return;
            }
            try {
                const response = await driveFetch('https://www.googleapis.com/oauth2/v3/userinfo');
                const user = await response.json();
                if (typeof user.email !== 'string') throw new Error('Google did not return an account email.');
                update({ connected: true, email: user.email });
                if (get(driveState).auto) await reconcile(false);
                else await list();
            } catch (error) {
                token = '';
                update({ connected: false });
                throw error;
            }
        });
    };
    resume();
    const tick = () => {
        resume();
        const state = get(driveState);
        if (state.connected && state.auto && !state.conflict && navigator.onLine && !running) {
            void exclusive(() => reconcile(false));
        }
    };
    const recover = () => {
        if (!running && !isCloudRestoreInProgress()) {
            void saveLocalRecovery().catch((error) => console.warn('Local recovery save failed:', error));
        }
    };
    const recoveryTimer = setInterval(recover, 30_000);
    const onVisibility = () => { if (document.visibilityState === 'hidden') recover(); };
    document.addEventListener('visibilitychange', onVisibility);
    timer = setInterval(tick, 120_000);
    window.addEventListener('online', tick);
    return () => {
        if (timer) clearInterval(timer);
        clearInterval(recoveryTimer);
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('online', tick);
    };
}
