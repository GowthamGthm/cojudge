<script lang="ts">
    import { createEventDispatcher, tick } from 'svelte';
    import { buildPatternGroups, type PatternProblem } from '$lib/algorithmPatterns';
    import practice from '$lib/stores/practiceStore';
    import ClearFiltersButton from './ClearFiltersButton.svelte';

    export let problems: PatternProblem[] = [];
    export let solved: Record<string, boolean> = {};
    export let sets: { id: string; title: string }[] = [];
    export let memberships: Record<string, string[]> = {};
    export let selectedSet = '*';
    export let initialPattern = '';
    const dispatch = createEventDispatcher<{ select: string; close: void; set: string }>();
    $: setTitles = new Map(sets.map((set) => [set.id, set.title]));
    let search = '';
    let selected = initialPattern;
    let detailElement: HTMLDivElement;
    async function selectPattern(id: string) {
        selected = id;
        await tick();
        detailElement?.scrollIntoView({ block: 'nearest', behavior: 'auto' });
    }
    let order: 'name' | 'progress' = 'name';
    $: hasFilters = Boolean(search.trim()) || selectedSet !== '*' || order !== 'name';
    function clearFilters() {
        search = '';
        order = 'name';
        dispatch('set', '*');
    }
    $: groups = buildPatternGroups(problems, solved);
    $: visible = groups.filter((g) => g.label.toLowerCase().includes(search.trim().toLowerCase()))
        .sort((a, b) => order === 'progress'
            ? a.solved / a.problems.length - b.solved / b.problems.length || a.label.localeCompare(b.label)
            : a.label.localeCompare(b.label));
    $: current = groups.find((g) => g.id === selected);
    $: recommended = current?.problems.filter((p) => !solved[p.id]).slice(0, 5) ?? [];
    $: revision = current?.problems.filter((p) => solved[p.id] && $practice.problems[p.id]?.revision).slice(0, 5) ?? [];
    $: solvedReview = current?.problems.filter((p) => solved[p.id]).slice(0, 5) ?? [];
</script>

<section class="tracker" aria-label="Algorithm patterns">
    <header>
        <div><h2>Algorithm Patterns</h2><p>Explore techniques by problem set.</p></div>
        <button type="button" class="back-button" onclick={() => dispatch('close')}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M19 12H5m7 7-7-7 7-7" />
            </svg>
            Back to sets
        </button>
    </header>
    <div class="controls" role="group" aria-label="Pattern filters">
        <div class="pattern-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" />
            </svg>
            <input type="search" placeholder="Search patterns..." aria-label="Search patterns" bind:value={search} />
        </div>
        <label>Problem set
            <select value={selectedSet} onchange={(event) => dispatch('set', event.currentTarget.value)}>
                <option value="*">All sets</option>
                {#each sets as set (set.id)}<option value={set.id}>{set.title}</option>{/each}
            </select>
        </label>
        <label>Sort
            <select bind:value={order}><option value="name">Name</option><option value="progress">Lowest progress</option></select>
        </label>
        {#if hasFilters}
            <ClearFiltersButton onClick={clearFilters} />
        {/if}
    </div>
    {#if initialPattern && !current}
        <p role="status">No problems for this pattern in the selected set. Try All sets.</p>
    {/if}
    {#if current}
        <div class="detail" bind:this={detailElement}>
            <div class="detail-heading">
                <h3>{current.label}</h3>
                <button type="button" onclick={() => dispatch('select', current!.id)}>Show all problems</button>
            </div>
            <p>{current.solved} of {current.problems.length} solved</p>
            {#if recommended.length}
                <h4>Recommended next</h4>
                <ol>
                    {#each recommended as p}
                        <li><a href={'/problems/' + p.id}>{p.title}</a> <span>{p.difficulty}</span>
                            {#each memberships[p.id] ?? [] as id}<small class="set-badge">{setTitles.get(id) ?? id}</small>{/each}
                        </li>
                    {/each}
                </ol>
            {:else}<p>All problems in this pattern are solved.</p>{/if}
            {#if revision.length || solvedReview.length}
                <h4>Revision</h4>
                <ul>
                    {#each (revision.length ? revision : solvedReview) as p}
                        <li><a href={'/problems/' + p.id}>{p.title}</a></li>
                    {/each}
                </ul>
            {/if}
            <details>
                <summary>Learning path · Easy to Hard</summary>
                <ol>
                    {#each current.problems as p}
                        <li><a href={'/problems/' + p.id}>{p.title}</a> <span>{p.difficulty}{solved[p.id] ? ' · Solved' : ''}</span>
                            {#each memberships[p.id] ?? [] as id}<small class="set-badge">{setTitles.get(id) ?? id}</small>{/each}
                        </li>
                    {/each}
                </ol>
            </details>
        </div>
    {/if}
    {#if visible.length}
        <div class="grid">
            {#each visible as group (group.id)}
                <button type="button" class="card" class:selected={selected === group.id}
                    aria-pressed={selected === group.id} onclick={() => selectPattern(group.id)}>
                    <span class="name">{group.label}</span>
                    <span class="count">{group.solved} / {group.problems.length} solved · {Math.round(group.solved / group.problems.length * 100)}%</span>
                    <span class="track" aria-hidden="true"><span style:width={group.solved / group.problems.length * 100 + '%'}></span></span>
                </button>
            {/each}
        </div>
    {:else}<p role="status">No patterns match your search.</p>{/if}
    <p class="note">Problems can belong to multiple patterns. Progress counts solved problems in each pattern.</p>
</section>

<style>
    .tracker { padding: 12px 0 24px; }
    header, .controls, .detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    h2, h3, h4, p { margin: 0 0 8px; }
    .controls {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        flex-wrap: wrap;
        gap: 8px 12px;
        margin: 12px 0;
        padding: 10px 12px;
        border: 1px solid var(--color-border);
        border-radius: 9px;
        background: var(--color-surface);
    }
    .pattern-search { position: relative; flex: 0 0 100%; min-width: 0; }
    .pattern-search svg { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); color: var(--color-text-secondary); pointer-events: none; }
    .controls input { box-sizing: border-box; width: 100%; min-width: 0; padding: 9px 12px 9px 36px; background: var(--color-bg); }
    .controls label { display: inline-flex; align-items: center; gap: 6px; font-size: .85rem; color: var(--color-text-secondary); }
    .controls select { max-width: 190px; }
    .controls :global(.clear-filters) { margin-left: auto; }
    .controls :focus-visible { outline: 2px solid var(--color-primary, #42c882); outline-offset: 2px; }
    .set-badge { display: inline-block; margin: 2px 3px; padding: 2px 5px; border: 1px solid var(--color-border); border-radius: 4px; color: var(--color-text-secondary); font-size: .7rem; }
    input, select, button { font: inherit; color: var(--color-text); background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 6px; padding: 7px 10px; }
    button { cursor: pointer; }
    .back-button { display: inline-flex; align-items: center; gap: 6px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; }
    .card { display: grid; text-align: left; gap: 6px; padding: 12px; }
    .card:hover, .card.selected { border-color: var(--color-primary, #42c882); }
    .name { font-weight: 600; }
    .count, .note, li span { font-size: .85rem; color: var(--color-text-secondary); }
    .track { height: 7px; border-radius: 6px; overflow: hidden; background: var(--color-border); }
    .track span { display: block; height: 100%; background: var(--color-primary, #42c882); }
    .detail { border: 1px solid var(--color-border); border-radius: 8px; padding: 14px; margin: 14px 0; background: var(--color-surface); }
    summary { cursor: pointer; color: var(--color-text-secondary); }
    .note { margin-top: 12px; }
    a { color: var(--color-primary, #42c882); }
</style>
