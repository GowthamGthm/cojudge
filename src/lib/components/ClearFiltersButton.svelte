<script lang="ts">
    export let onClick: () => void;
    export let disabled = false;
</script>

<button type="button" class="clear-filters" onclick={onClick} {disabled}>
    Clear filters <span aria-hidden="true">×</span>
</button>

<style>
    .clear-filters {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 7px 10px;
        border: 1px solid transparent;
        border-radius: 6px;
        background: var(--color-surface);
        color: var(--color-text-secondary);
        font: inherit;
        font-size: .85rem;
        cursor: pointer;
        white-space: nowrap;
    }
    .clear-filters:enabled:hover { border-color: var(--color-border); background: var(--color-surface-hover); color: var(--color-text); }
    .clear-filters:disabled { opacity: .5; cursor: default; }
    .clear-filters:focus-visible { outline: 2px solid var(--color-primary, #42c882); outline-offset: 2px; }
</style>
