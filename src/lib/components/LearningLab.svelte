<script lang="ts">
    import { createEventDispatcher, onMount } from 'svelte';
    import {
        dryAlgorithms, dryRun, extendedAlgorithms, graphAlgorithms,
        type DryAlgorithm, type DryStep
    } from '$lib/learningLab';
    import DryRunDiagram from './DryRunDiagram.svelte';

    export let problemId: string;
    export let examples: { input?: string }[] = [];
    const dispatch = createEventDispatcher<{ close: void }>();
    let dialog: HTMLDialogElement;
    const slug = problemId.split('/').pop();
    let algorithm: DryAlgorithm = slug === 'two-sum' ? 'two-sum'
        : slug === 'binary-search' ? 'binary'
        : slug === 'two-sum-ii-input-array-is-sorted' ? 'two-pointers' : 'linear';
    const sample = examples[0]?.input ?? '';
    const sampleArray = /\[\s*-?\d+(?:\s*,\s*-?\d+)*\s*\]/.exec(sample)?.[0];
    let input = sampleArray ?? '[2, 7, 11, 15]';
    let target = Number(/target\s*=\s*(-?\d+)/i.exec(sample)?.[1] ?? 9);
    let k = 2;
    let edgeInput = '[[1,2],[1,3],[2,4],[3,4]]';
    let numbers: number[] = [];
    let steps: DryStep[] = [];
    let position = 0;
    let error = '';
    let timer: ReturnType<typeof setInterval> | undefined;
    let playing = false;
    $: current = steps[position];
    function stop() {
        if (timer) clearInterval(timer);
        timer = undefined;
        playing = false;
    }
    function loadTrace() {
        stop();
        error = '';
        try {
            const parsed: unknown = JSON.parse(input);
            if (!Array.isArray(parsed) || parsed.some(n => typeof n !== 'number'))
                throw new Error('Enter a JSON array of integers, such as [2, 7, 11, 15].');
            const edges = graphAlgorithms.includes(algorithm) ? JSON.parse(edgeInput) : [];
            const trace = dryRun(algorithm, parsed, Number(target), Number(k), edges);
            numbers = parsed;
            steps = trace;
            position = 0;
        } catch (e) {
            steps = [];
            error = e instanceof SyntaxError ? 'Enter a valid JSON array.' : (e as Error).message;
        }
    }
    function selectExample() {
        stop(); steps = []; error = '';
        if (graphAlgorithms.includes(algorithm)) {
            input = '[1, 2, 3, 4]'; edgeInput = '[[1,2],[1,3],[2,4],[3,4]]';
        } else if (['inorder', 'preorder', 'level-order'].includes(algorithm)) input = '[4, 2, 6, 1, 3, 5, 7]';
        else if (algorithm === 'fibonacci') input = '[6]';
        else if (algorithm === 'subsets') input = '[1, 2, 3]';
        else if (extendedAlgorithms.includes(algorithm)) input = '[5, 2, 4, 1, 3]';
        else { input = sampleArray ?? '[2, 7, 11, 15]'; }
    }
    function move(delta: number) {
        stop();
        position = Math.max(0, Math.min(steps.length - 1, position + delta));
    }
    function play() {
        if (playing) { stop(); return; }
        if (position >= steps.length - 1) position = 0;
        playing = true;
        timer = setInterval(() => {
            if (position < steps.length - 1) position++;
            if (position >= steps.length - 1) stop();
        }, 800);
    }
    onMount(() => {
        dialog.showModal();
        loadTrace();
        return stop;
    });
</script>

<dialog bind:this={dialog} onclose={() => { stop(); dispatch('close'); }} aria-labelledby="lab-title">
    <div class="lab">
        <header>
            <div><h2 id="lab-title">Sample Dry Run</h2><p>Learn how a sample algorithm works, one step at a time.</p></div>
            <button type="button" onclick={() => dialog.close()} aria-label="Close sample dry run">×</button>
        </header>
            <section>
                <h3>Explore a sample algorithm</h3>
                <p>Choose an algorithm and input to see its example steps. This sample does not run or trace your editor code.</p>
                <div class="fields">
                    <label>Algorithm
                        <select bind:value={algorithm} onchange={(e) => { algorithm = e.currentTarget.value as DryAlgorithm; selectExample(); }}>
                            {#each dryAlgorithms as item}<option value={item.id}>{item.label}</option>{/each}
                        </select>
                    </label>
                    <label class="array-input">
                        {graphAlgorithms.includes(algorithm) ? 'Node values (JSON)' : algorithm === 'fibonacci' ? 'Fibonacci index (JSON)' : ['inorder', 'preorder', 'level-order'].includes(algorithm) ? 'Tree values · level order' : algorithm === 'reverse-list' ? 'Linked list values (JSON)' : 'Array (JSON)'}
                        <input bind:value={input} oninput={() => { stop(); steps = []; }} />
                    </label>
                    {#if graphAlgorithms.includes(algorithm)}
                        <label class="array-input">Directed edges (JSON pairs)
                            <input bind:value={edgeInput} oninput={() => { stop(); steps = []; }} />
                        </label>
                    {/if}
                    {#if algorithm === 'window'}
                        <label>Window size <input type="number" min="1" max="30" bind:value={k} oninput={() => { stop(); steps = []; }} /></label>
                    {:else if !extendedAlgorithms.includes(algorithm) && algorithm !== 'stack' && algorithm !== 'queue'}
                        <label>Target <input type="number" bind:value={target} oninput={() => { stop(); steps = []; }} /></label>
                    {/if}
                </div>
                <button type="button" class="primary" onclick={loadTrace}>Run sample</button>
                {#if error}<p class="error" role="alert">{error}</p>{/if}
                {#if current && steps.length}
                    <div class="trace">
                        <div class="trace-heading">
                            <strong>Step {position + 1} / {steps.length}</strong>
                            <div class="transport">
                                <button type="button" disabled={position === 0} onclick={() => move(-1)}>Previous</button>
                                <button type="button" onclick={play}>{playing ? 'Pause' : 'Play'}</button>
                                <button type="button" disabled={position >= steps.length - 1} onclick={() => move(1)}>Next</button>
                                <button type="button" onclick={() => { stop(); position = 0; }}>Reset</button>
                            </div>
                        </div>
                        <p aria-live="polite">{current.message}</p>
                        {#if current.visual?.kind === 'nodes'}
                            <DryRunDiagram visual={current.visual} />
                            <p>Green marks the current node. Outlined nodes have been visited.</p>
                        {:else if current.visual?.kind === 'choices'}
                            <p><strong>Current subset</strong> [{current.visual.values.join(', ')}]</p>
                            <p><strong>Saved subsets</strong> {current.visual.results.map(r => '[' + r.join(', ') + ']').join(' · ') || 'None yet'}</p>
                        {:else}
                            {#if current.visual?.kind === 'array'}<p><strong>{current.visual.label}</strong></p>{/if}
                            <div class="array" aria-label="Array values">
                                {#each current.visual?.kind === 'array' ? current.visual.values : numbers as n, i}
                                    <div class="cell" class:highlight={current.active.includes(i)}><small>{i}</small><strong>{n ?? '—'}</strong></div>
                                {/each}
                            </div>
                        {/if}
                        <div class="variables">
                            {#each Object.entries(current.variables) as [name, value]}
                                <span><b>{name}</b> = {value}</span>
                            {/each}
                        </div>
                        {#if algorithm === 'two-sum'}
                            <p><strong>Hash map</strong> {current.memory.length ? current.memory.map(([key, val]) => key + ' → ' + val).join(', ') : 'Empty'}</p>
                        {/if}
                        {#if current.structure}
                            <p><strong>{algorithm === 'stack' ? 'Stack · top at right' : 'Queue · front at left'}</strong>
                                {current.structure.length ? '[' + current.structure.join(', ') + ']' : 'Empty'}
                            </p>
                        {/if}
                    </div>
                {/if}
            </section>
    </div>
</dialog>

<style>
    dialog { width: min(720px, 94vw); max-height: 88vh; padding: 0; color: var(--color-text); background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 12px; }
    dialog::backdrop { background: #0008; }
    .lab { padding: 18px; display: grid; gap: 14px; }
    header, .fields, .trace-heading, .transport, .variables, .array { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    header, .trace-heading { justify-content: space-between; }
    h2, h3, p { margin: 0; }
    p { color: var(--color-text-secondary); font-size: .85rem; line-height: 1.5; }
    button, input, select { font: inherit; color: var(--color-text); background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 6px; padding: 7px 10px; }
    button { cursor: pointer; font-size: .85rem; }
    button:disabled { opacity: .5; cursor: default; }
    .primary { border-color: var(--color-primary, #42c882); }
    .primary { justify-self: start; }
    section { display: grid; gap: 12px; }
    label { display: grid; gap: 4px; font-size: .8rem; color: var(--color-text-secondary); }
    .array-input { flex: 1 1 180px; }
    input[type=number] { width: 85px; }
    .trace { padding: 12px; border: 1px solid var(--color-border); border-radius: 8px; display: grid; gap: 8px; }
    .array { align-items: stretch; }
    .cell { min-width: 36px; display: grid; text-align: center; padding: 5px; border: 1px solid var(--color-border); border-radius: 5px; }
    .cell small { color: var(--color-text-secondary); }
    .cell.highlight { border-color: var(--color-primary, #42c882); background: var(--color-surface-hover); }
    .variables span { font-size: .8rem; border: 1px solid var(--color-border); border-radius: 5px; padding: 4px 7px; }
    .error { color: var(--color-hard, #dc2626); }
</style>
