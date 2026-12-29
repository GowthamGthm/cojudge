export type BackupSelection =
    | { kind: 'solution' | 'content'; id: string }
    | { kind: 'file'; id: string; fileId?: string };

export type BackupItem = BackupSelection & { label: string; text: string };
export type BackupSnapshot = {
    version: 1;
    data: Record<string, unknown>;
    content: Record<string, string>;
    background?: string | null;
};

type SavedFile = { fileId: string; fileName?: string; content?: string; [key: string]: unknown };

function record(value: unknown): Record<string, unknown> {
    return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

function files(value: unknown): SavedFile[] {
    try {
        const parsed: unknown = typeof value === 'string' ? JSON.parse(value) : value;
        return Array.isArray(parsed)
            ? parsed.filter((entry): entry is SavedFile => typeof record(entry).fileId === 'string')
            : [];
    } catch { return []; }
}

export function backupItems(snapshot: BackupSnapshot): BackupItem[] {
    const items: BackupItem[] = [];
    for (const [id, code] of Object.entries(record(snapshot.data.solutions))) {
        items.push({ kind: 'solution', id, label: 'Solution · ' + id,
            text: typeof code === 'string' ? code : JSON.stringify(code, null, 2) ?? '' });
    }
    for (const [workspace, value] of Object.entries(record(snapshot.data.files))) {
        for (const file of files(value)) {
            items.push({ kind: 'file', id: workspace, fileId: file.fileId,
                label: 'File · ' + (file.fileName || file.fileId) + ' · ' + workspace,
                text: typeof file.content === 'string' ? file.content : JSON.stringify(file, null, 2) });
        }
    }
    for (const [id, content] of Object.entries(snapshot.content)) {
        items.push({ kind: 'content', id, label: 'Content · ' + id, text: content });
    }
    return items;
}

// Restore one file without replacing the other files in its workspace.
export function mergeBackupFile(existing: unknown, incoming: unknown, fileId: string): string {
    const file = files(incoming).find((entry) => entry.fileId === fileId);
    if (!file) throw new Error('Selected file is missing from this backup.');
    const current = files(existing);
    const index = current.findIndex((entry) => entry.fileId === fileId);
    if (index < 0) current.push(file);
    else current[index] = file;
    return JSON.stringify(current);
}
