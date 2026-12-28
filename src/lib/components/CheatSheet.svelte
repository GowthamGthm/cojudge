<script lang="ts">
    import { createEventDispatcher, onMount } from 'svelte';
    import { cheatSheets } from '$lib/cheatSheets';
    export let language: string;
    const dispatch = createEventDispatcher<{ close: void }>();
    let selected = cheatSheets[language] ? language : 'java';
    let query = '';
    let group = 'All topics';
    let dialog: HTMLDialogElement;
    let copied = '';
    let copyTimer: ReturnType<typeof setTimeout> | undefined;
    $: sheet = cheatSheets[selected];
    const groups = ['Language basics', 'Arrays and collections', 'Data structures', 'Strings', 'Numbers and utilities', 'Algorithms', 'Input and output'];
    $: availableGroups = groups.filter((name) => sheet.sections.some((section) => section.group === name));
    $: sections = sheet.sections.filter((section) =>
        (group === 'All topics' || section.group === group) &&
        (section.title + ' ' + section.group + ' ' + section.code).toLowerCase().includes(query.trim().toLowerCase()));
    onMount(() => {
        dialog.showModal();
        return () => { if (copyTimer) clearTimeout(copyTimer); };
    });
    async function copyCode(code: string, title: string) {
        try {
            await navigator.clipboard.writeText(code);
            copied = 'Copied: ' + title;
        } catch {
            copied = 'Clipboard unavailable. Select the code to copy it.';
        }
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(() => copied = '', 2500);
    }
</script>

<dialog bind:this={dialog} onclose={() => dispatch('close')} aria-labelledby="cheat-title">
    <div class="sheet">
        <header>
            <h2 id="cheat-title">Syntax Cheat Sheet</h2>
            <button type="button" onclick={() => dialog.close()} aria-label="Close cheat sheet">×</button>
        </header>
        <div class="filters">
            <label>Language
                <select bind:value={selected} onchange={() => { query = ''; group = 'All topics'; copied = ''; }}>
                    {#each Object.entries(cheatSheets) as [id, entry]}
                        <option value={id}>{entry.label}</option>
                    {/each}
                </select>
            </label>
            <label>Search
                <input type="search" placeholder="Search syntax or topic" bind:value={query} />
            </label>
        </div>
        <nav class="topics" aria-label="Cheat sheet topics">
            {#each ['All topics', ...availableGroups] as topic}
                <button type="button" class:active={group === topic} aria-pressed={group === topic}
                    onclick={() => { group = topic; }}>{topic}</button>
            {/each}
        </nav>
        <div class="sections">
            {#each sections as section (section.title)}
                <section>
                    <div class="section-heading">
                        <div><span class="category">{section.group}</span><h3>{section.title}</h3></div>
                        <button type="button" onclick={() => copyCode(section.code, section.title)}>Copy</button>
                    </div>
                    <pre><code>{section.code}</code></pre>
                </section>
            {:else}
                <p role="status">No matching syntax found.</p>
            {/each}
        </div>
        <div class="feedback" role="status">{copied}</div>
    </div>
</dialog>

<style>
    dialog { color: var(--color-text); background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 12px; padding: 0; width: min(820px, 94vw); max-height: 88vh; overflow: hidden; }
    dialog::backdrop { background: #0008; }
    .sheet { display: flex; flex-direction: column; max-height: 88vh; padding: 18px; gap: 12px; }
    header, .section-heading, .filters { display: flex; align-items: center; gap: 10px; }
    header, .section-heading { justify-content: space-between; }
    h2, h3 { margin: 0; }
    h2 { font-size: 1.25rem; }
    h3 { font-size: 1rem; }
    .filters { flex-wrap: wrap; }
    label { display: grid; gap: 4px; flex: 1 1 140px; font-size: .85rem; color: var(--color-text-secondary); }
    input, select, button { color: var(--color-text); background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 6px; padding: 6px 9px; font: inherit; }
    button { cursor: pointer; }
    .topics { display: flex; flex-wrap: wrap; gap: 6px; }
    .topics button { font-size: .8rem; }
    .topics button.active { border-color: var(--color-primary, #5688dd); background: var(--color-surface-hover, var(--color-bg)); font-weight: 600; }
    .category { font-size: .72rem; color: var(--color-text-secondary); }
    .sections { min-height: 0; overflow: auto; }
    section { margin-bottom: 16px; }
    pre { margin: 6px 0 0; padding: 12px; overflow: auto; border-radius: 6px; border: 1px solid var(--color-border); background: var(--color-bg); }
    code { font-family: ui-monospace, Consolas, monospace; font-size: .88rem; }
    .feedback { min-height: 1em; font-size: .8rem; color: var(--color-text-secondary); }
</style>
