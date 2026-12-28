<script lang="ts">
    import type { Visual } from '$lib/dryRunExtended';
    export let visual: Extract<Visual, { kind: 'nodes' }>;
    function point(i: number, count: number, layout: 'list' | 'tree' | 'graph') {
        if (layout === 'list') return { x: 32 + i * 60, y: 45 };
        if (layout === 'tree') {
            const depth = Math.floor(Math.log2(i + 1));
            const offset = i - (2 ** depth - 1);
            return { x: 24 + (offset + 0.5) * 432 / 2 ** depth, y: 25 + depth * 60 };
        }
        const angle = 2 * Math.PI * i / count - Math.PI / 2;
        return count === 1 ? { x: 240, y: 155 } : { x: 240 + 185 * Math.cos(angle), y: 155 + 125 * Math.sin(angle) };
    }
    $: points = visual.values.map((_, i) => point(i, visual.values.length, visual.layout));
    $: width = visual.layout === 'list' ? Math.max(64, visual.values.length * 60 + 4) : 480;
    $: height = visual.layout === 'list' ? 90 : visual.layout === 'tree'
        ? 55 + Math.floor(Math.log2(visual.values.length)) * 60 : 310;
    function edge(a: { x: number; y: number }, b: { x: number; y: number }) {
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (!d) return `M ${a.x - 9} ${a.y - 12} C ${a.x - 35} ${a.y - 40}, ${a.x + 35} ${a.y - 40}, ${a.x + 9} ${a.y - 12}`;
        return `M ${a.x + dx * 16 / d} ${a.y + dy * 16 / d} L ${b.x - dx * 20 / d} ${b.y - dy * 20 / d}`;
    }
</script>

<div class="diagram">
    <svg viewBox={`0 0 ${width} ${height}`} style={visual.layout === 'list' ? `min-width: ${width}px` : ''} role="img" aria-label={`${visual.layout} diagram`}>
        <defs>
            <marker id="dry-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0 0 L6 3 L0 6 Z" fill="currentColor" />
            </marker>
        </defs>
        {#each visual.edges as [a, b]}
            <path d={edge(points[a], points[b])} class="edge" marker-end="url(#dry-arrow)" />
        {/each}
        {#each points as p, i}
            <g class:active={visual.active.includes(i)} class:visited={visual.visited.includes(i)}>
                <circle cx={p.x} cy={p.y} r="16" />
                <text x={p.x} y={p.y} text-anchor="middle" dominant-baseline="central">{visual.values[i]}</text>
            </g>
        {/each}
    </svg>
</div>
<style>
    .diagram { overflow-x: auto; color: var(--color-text-secondary); }
    svg { display: block; width: 100%; max-width: 100%; }
    .edge { stroke: currentColor; stroke-width: 1.5; fill: none; }
    circle { fill: var(--color-bg); stroke: var(--color-border); stroke-width: 2; }
    text { fill: var(--color-text); font-size: 12px; }
    .visited circle { stroke: var(--color-primary, #42c882); }
    .active circle { fill: var(--color-surface-hover); stroke: var(--color-primary, #42c882); stroke-width: 3; }
</style>
