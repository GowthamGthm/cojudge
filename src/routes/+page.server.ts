import type { PageServerLoad } from './$types';
import { getDashboardView } from '$lib/server/dashboardCatalog';
import { env } from '$env/dynamic/private';
import { getDownloadCount } from '$lib/server/downloadCount';

const DEMO_COOKIE = 'cojudge_demo';

export const load: PageServerLoad = async ({ url, cookies, depends }) => {
    depends('app:dashboard');
    if (env.IS_DEMO_SITE === 'true') {
        if (url.searchParams.has('demo')) {
            cookies.set(DEMO_COOKIE, '1', { path: '/', httpOnly: true, sameSite: 'lax' });
        } else if (url.searchParams.has('landing') || (!url.search && cookies.get(DEMO_COOKIE) !== '1')) {
            return { showLanding: true as const, downloads: await getDownloadCount() };
        }
    }
    const view = await getDashboardView(url.searchParams.get('course') ?? cookies.get('cojudge_course'));
    return { ...view, showLanding: false as const };
};
