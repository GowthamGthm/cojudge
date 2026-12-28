import { json } from '@sveltejs/kit';
import { getDashboardCatalog } from '$lib/server/dashboardCatalog';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async () => {
    await getDashboardCatalog(true);
    return json({ ok: true });
};
