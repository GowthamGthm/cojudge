<script lang="ts">
    import { onMount } from 'svelte';
    import practice, { practiceDay, practiceStreak, recentDays, setPracticePreferences, toggleRevision } from '$lib/stores/practiceStore';
    type Problem = { id: string; title: string };
    export let problems: Problem[] = [];
    export let allProblems: Problem[] = [];
    export let solved: Record<string, boolean> = {};
    let now = Date.now();
    let metric: 'solves' | 'minutes' = 'solves';
    onMount(() => {
        const timer = setInterval(() => now = Date.now(), 60_000);
        return () => clearInterval(timer);
    });
    $: today = $practice.days[practiceDay(now)]?.solved.length ?? 0;
    $: streak = practiceStreak($practice.days, now);
    $: calendar = recentDays(28, now);
    $: last = allProblems.filter((p) => $practice.problems[p.id]?.opened)
        .sort((a, b) => ($practice.problems[b.id].opened ?? 0) - ($practice.problems[a.id].opened ?? 0))[0];
    $: next = problems.find((p) => !solved[p.id] && !$practice.problems[p.id]?.attempted)
        ?? problems.find((p) => !solved[p.id]);
    $: revisionQueue = allProblems.filter((p) => $practice.problems[p.id]?.revision);
    $: weekly = recentDays(7, now).map((day) => ({
        label: day.slice(5), count: metric === 'solves' ? ($practice.days[day]?.solved.length ?? 0)
            : Math.round(($practice.days[day]?.seconds ?? 0) / 60)
    }));
    $: monthly = Array.from({ length: 6 }, (_, i) => {
        const date = new Date(now);
        date.setDate(1);
        date.setMonth(date.getMonth() - (5 - i));
        const prefix = practiceDay(date.getTime()).slice(0, 7);
        const count = Object.entries($practice.days).filter(([key]) => key.startsWith(prefix))
            .reduce((sum, [, value]) => sum + (metric === 'solves' ? value.solved.length : value.seconds / 60), 0);
        return { label: date.toLocaleDateString(undefined, { month: 'short', year: '2-digit' }), count: Math.round(count) };
    });
    function goalChanged(event: Event) {
        const value = Number((event.currentTarget as HTMLInputElement).value);
        setPracticePreferences({ goal: Math.max(1, Math.min(100, Math.round(value) || 1)) });
    }
</script>

<section class="practice-dashboard" aria-label="Practice overview">
    <div class="summary">
        <div class="goal">
            <strong>Daily goal</strong>
            <div class="goal-progress">
                <progress max={$practice.goal} value={Math.min(today, $practice.goal)} aria-label="Daily goal"></progress>
                <span>{today}/{ $practice.goal }</span>
            </div>
        </div>
        <div><strong>Streak</strong><span>{streak} day{streak === 1 ? '' : 's'}</span></div>
        {#if last}
            <div><strong>{next?.id === last.id ? 'Continue · Recommended' : 'Continue solving'}</strong><a href={'/problems/' + last.id}>{last.title}</a></div>
        {/if}
        {#if next && next.id !== last?.id}
            <div><strong>Recommended next</strong><a href={'/problems/' + next.id}>{next.title}</a></div>
        {/if}
    </div>
    {#if revisionQueue.length}
        <details>
            <summary>Revision queue ({revisionQueue.length})</summary>
            <ul class="revision-list">
                {#each revisionQueue as problem}
                    <li><a href={'/problems/' + problem.id}>{problem.title}</a>
                        <button type="button" onclick={() => toggleRevision(problem.id)} aria-label={'Remove ' + problem.title + ' from revision queue'}>Remove</button>
                    </li>
                {/each}
            </ul>
        </details>
    {/if}
    <details>
        <summary>Practice analytics and preferences</summary>
        <div class="preferences">
            <label>Daily goal <input type="number" min="1" max="100" value={$practice.goal} onchange={goalChanged} /></label>
            <label><input type="checkbox" checked={$practice.compact} onchange={(e) => setPracticePreferences({ compact: e.currentTarget.checked })} /> Compact problem list</label>
            <label>Chart metric
                <select bind:value={metric}><option value="solves">Solves</option><option value="minutes">Minutes</option></select>
            </label>
        </div>
        <h3>Last 28 days</h3>
        <div class="calendar">
            {#each calendar as day}
                <span class:practiced={Boolean($practice.days[day])} title={day + ($practice.days[day] ? ' · practiced' : ' · no activity')} aria-label={day}></span>
            {/each}
        </div>
        <div class="charts">
            {#each [{ title: 'Last 7 days · ' + metric, values: weekly }, { title: 'Last 6 months · ' + metric, values: monthly }] as chart}
                <div>
                    <h3>{chart.title}</h3>
                    {#each chart.values as point}
                        <div class="bar-row"><span>{point.label}</span><progress max={Math.max(1, ...chart.values.map((v) => v.count))} value={point.count}></progress><b>{point.count}</b></div>
                    {/each}
                </div>
            {/each}
        </div>
    </details>
</section>

<style>
    .practice-dashboard { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; border: 1px solid var(--color-border); border-radius: 8px; padding: 8px 12px; margin: 8px 0 10px; background: var(--color-surface); }
    .summary, .preferences, .charts { display: flex; flex-wrap: wrap; gap: 12px; }
    .summary { flex: 1 1 480px; align-items: center; gap: 8px 16px; }
    .summary > div { display: grid; gap: 2px; min-width: 0; }
    .summary > div + div { border-left: 1px solid var(--color-border); padding-left: 14px; }
    .summary strong { font-size: .72rem; font-weight: 500; color: var(--color-text-secondary); }
    .summary span, .summary a { font-size: .85rem; }
    .summary a { overflow-wrap: anywhere; color: var(--color-primary); }
    .goal-progress { display: flex; align-items: center; gap: 6px; }
    .goal-progress progress { width: 64px; height: 7px; }
    progress { width: 100%; accent-color: var(--color-primary, #42c882); }
    details[open] { flex: 1 0 100%; }
    summary { cursor: pointer; color: var(--color-text-secondary); font-size: .78rem; }
    @media (max-width: 560px) {
        .summary { flex-basis: 100%; }
        .summary > div + div { border: 0; padding-left: 0; }
    }
    .preferences { margin: 12px 0; align-items: center; }
    input[type=number] { width: 65px; background: var(--color-bg); color: var(--color-text); border: 1px solid var(--color-border); border-radius: 5px; padding: 4px; }
    .calendar { display: grid; grid-template-columns: repeat(14, 15px); gap: 4px; }
    .calendar span { width: 15px; height: 15px; border-radius: 3px; background: var(--color-border); }
    .calendar .practiced { background: var(--color-primary, #42c882); }
    .charts > div { flex: 1 1 220px; }
    .revision-list { padding-left: 18px; }
    .revision-list li { margin: 5px 0; }
    .revision-list button { margin-left: 8px; color: var(--color-text-secondary); background: transparent; border: 1px solid var(--color-border); border-radius: 4px; cursor: pointer; }
    h3 { font-size: .95rem; margin: 12px 0 8px; }
    .bar-row { display: grid; grid-template-columns: 60px 1fr 25px; align-items: center; gap: 6px; font-size: .8rem; }
</style>
