<script lang="ts">
    import { onMount } from 'svelte';
    import { openPractice, addPracticeSeconds } from '$lib/stores/practiceStore';
    export let id: string;
    onMount(() => {
        openPractice(id);
        let last = Date.now();
        let interaction = last;
        let remainder = 0;
        let active = document.visibilityState === 'visible' && document.hasFocus();
        const interact = () => {
            const now = Date.now();
            if (now - interaction >= 300_000) last = now;
            interaction = now;
        };
        const flush = () => {
            const now = Date.now();
            if (active) {
                remainder += Math.max(0, Math.min(now - last, 30_000, interaction + 300_000 - last));
                const seconds = Math.floor(remainder / 1000);
                if (seconds) { addPracticeSeconds(id, seconds); remainder -= seconds * 1000; }
            }
            last = now;
        };
        const visibility = () => { flush(); active = document.visibilityState === 'visible' && document.hasFocus(); };
        const focus = () => { flush(); active = document.visibilityState === 'visible'; interact(); };
        const blur = () => { flush(); active = false; };
        const timer = setInterval(flush, 15_000);
        window.addEventListener('keydown', interact);
        window.addEventListener('pointerdown', interact);
        window.addEventListener('focus', focus);
        window.addEventListener('blur', blur);
        document.addEventListener('visibilitychange', visibility);
        return () => {
            flush();
            clearInterval(timer);
            window.removeEventListener('keydown', interact);
            window.removeEventListener('pointerdown', interact);
            window.removeEventListener('focus', focus);
            window.removeEventListener('blur', blur);
            document.removeEventListener('visibilitychange', visibility);
        };
    });
</script>
