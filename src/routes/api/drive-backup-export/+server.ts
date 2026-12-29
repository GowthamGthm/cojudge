import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { dev } from '$app/environment';
import process from 'node:process';
import {
    startBackupExport, appendBackupExport, finishBackupExport, cancelBackupExport, EXPORT_CHUNK_BYTES
} from '$lib/server/driveBackupExport';

export const POST: RequestHandler = async ({ request }) => {
    if (!dev && !process.env.COJUDGE_DESKTOP_TOKEN) return json({ error: 'Desktop export only.' }, { status: 403 });
    try {
        const body = await request.json();
        if (body.action === 'start' && typeof body.filename === 'string')
            return json({ id: await startBackupExport(body.filename) });
        if (typeof body.id !== 'string') throw new Error('Invalid backup download session.');
        if (body.action === 'finish') return json({ filePath: await finishBackupExport(body.id) });
        if (body.action === 'cancel') { await cancelBackupExport(body.id); return json({ ok: true }); }
        throw new Error('Invalid backup download action.');
    } catch (error) {
        return json({ error: error instanceof Error ? error.message : 'Could not save backup.' }, { status: 400 });
    }
};

export const PUT: RequestHandler = async ({ request, url }) => {
    if (!dev && !process.env.COJUDGE_DESKTOP_TOKEN) return json({ error: 'Desktop export only.' }, { status: 403 });
    try {
        const id = url.searchParams.get('id') ?? '';
        const index = Number(url.searchParams.get('index') ?? '-1');
        const length = Number(request.headers.get('content-length') ?? 0);
        if (length > EXPORT_CHUNK_BYTES) throw new Error('Backup chunk is too large.');
        const chunk = new Uint8Array(await request.arrayBuffer());
        await appendBackupExport(id, index, chunk);
        return json({ ok: true });
    } catch (error) {
        return json({ error: error instanceof Error ? error.message : 'Could not save backup.' }, { status: 400 });
    }
};
