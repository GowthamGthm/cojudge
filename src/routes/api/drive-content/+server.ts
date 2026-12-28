import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { isExamModeEnabled } from '$lib/server/examMode';
import { readDriveContent, restoreDriveContent } from '$lib/server/driveContent';
import type { RequestHandler } from './$types';

function unavailable() {
    return env.IS_DEMO_SITE === 'true' || isExamModeEnabled();
}

export const GET: RequestHandler = async () => {
    if (unavailable()) return json({ error: 'Content backup is unavailable in this mode.' }, { status: 403 });
    try { return json({ content: await readDriveContent() }); }
    catch (error) { return json({ error: String(error) }, { status: 500 }); }
};

export const POST: RequestHandler = async ({ request }) => {
    if (unavailable()) return json({ error: 'Content restore is unavailable in this mode.' }, { status: 403 });
    try {
        const body = await request.json();
        if (!body.content || typeof body.content !== 'object' || Array.isArray(body.content)) {
            return json({ error: 'Invalid content.' }, { status: 400 });
        }
        await restoreDriveContent(body.content);
        return json({ ok: true });
    } catch (error) { return json({ error: String(error) }, { status: 400 }); }
};
