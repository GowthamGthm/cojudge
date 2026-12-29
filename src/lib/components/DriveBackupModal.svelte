<script lang="ts">
    import {
        driveState, connectDrive, disconnectDrive, setDriveAuto, backupToDrive,
        restoreFromDrive, restoreSelectedFromDrive, keepLocalOnDrive, previewDriveBackup, downloadDriveBackup, localRecoveryHistory, restoreLocalRecovery
    } from '$lib/driveBackup';
    import type { BackupItem } from '$lib/driveBackupView';

    export let open = false;
    export let onClose: () => void = () => {};
    let passphrase = '';
    let revisionId = '';
    let items: BackupItem[] = [];
    let sections: string[] = [];
    let previewLoaded = false;
    let search = '';
    let selection = '';
    let restoreIndices: number[] = [];
    let confirmAction: 'restore' | 'local' | 'selective' | 'recovery' | 'readable' | null = null;
    let recoveries: number[] = [];
    let recoveryId = 0;
    let wasOpen = false;
    $: if (open && !wasOpen) {
        wasOpen = true;
        void localRecoveryHistory().then((ids) => recoveries = ids).catch(() => recoveries = []);
    } else if (!open) wasOpen = false;
    let error = '';
    let loadingItems = false;
    let requestNumber = 0;
    $: selectedItem = selection === '' ? undefined : items[Number(selection)];
    $: visibleItems = items.map((item, index) => ({ item, index }))
        .filter(({ item }) => item.label.toLowerCase().includes(search.trim().toLowerCase()));

    async function connect() {
        error = '';
        await connectDrive(passphrase);
        passphrase = '';
    }
    function selectRevision(id: string) {
        requestNumber++;
        revisionId = id;
        selection = '';
        restoreIndices = [];
        items = [];
        sections = [];
        search = '';
        previewLoaded = false;
        loadingItems = false;
        error = '';
    }
    async function preview() {
        const request = ++requestNumber;
        error = '';
        loadingItems = true;
        try {
            const result = await previewDriveBackup(revisionId);
            if (request !== requestNumber) return;
            items = result.items;
            sections = result.sections;
            previewLoaded = true;
        } catch (e) { if (request === requestNumber) error = e instanceof Error ? e.message : String(e); }
        finally { if (request === requestNumber) loadingItems = false; }
    }
    async function saveBackup(readable = false) {
        error = '';
        confirmAction = null;
        try {
            const path = await downloadDriveBackup(revisionId, readable);
            error = 'Backup downloaded · ' + path;
        } catch (e) { error = e instanceof Error ? e.message : String(e); }
    }
    async function execute() {
        const action = confirmAction;
        confirmAction = null;
        if (action === 'local') await keepLocalOnDrive();
        if (action === 'restore') await restoreFromDrive(revisionId);
        if (action === 'selective' && restoreIndices.length)
            await restoreSelectedFromDrive(revisionId, restoreIndices.map((index) => items[index]));
        if (action === 'readable') await saveBackup(true);
        if (action === 'recovery') await restoreLocalRecovery(recoveryId);
    }
    function close() {
        requestNumber++;
        revisionId = '';
        items = [];
        sections = [];
        previewLoaded = false;
        selection = '';
        restoreIndices = [];
        search = '';
        confirmAction = null;
        error = '';
        onClose();
    }
</script>

{#if open}
    <div class="overlay" role="presentation">
        <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="drive-title" tabindex="-1">
            <header><h2 id="drive-title">Google Drive Backup</h2><button type="button" onclick={close} aria-label="Close">×</button></header>
            {#if !$driveState.connected}
                <p>{$driveState.locked ? 'Unlock your saved Drive connection.' : 'Connect a Google account to back up and restore your Cojudge workspace in Drive’s private app-data folder.'}</p>
                <label>Backup passphrase (optional)
                    <input type="password" bind:value={passphrase} autocomplete="off" placeholder="Enter passphrase to encrypt or unlock" />
                </label>
                <p class="hint">Use the same passphrase on each device. Cojudge cannot recover it. Older unencrypted versions remain unencrypted.</p>
                <button type="button" onclick={connect} disabled={$driveState.busy}>{$driveState.locked ? 'Unlock backup' : 'Sign in with Google'}</button>
                {#if $driveState.locked}<button type="button" onclick={disconnectDrive}>Disconnect</button>{/if}
            {:else}
                <p>Connected as <strong>{$driveState.email}</strong></p>
                <label class="check"><input type="checkbox" checked={$driveState.auto} onchange={(e) => setDriveAuto(e.currentTarget.checked)} /> Automatic backup</label>
                <p class="hint">{$driveState.lastBackup ? 'Last checked ' + new Date($driveState.lastBackup).toLocaleString() : 'Backup has not been checked yet.'}</p>
                <div class="actions">
                    <button type="button" onclick={backupToDrive} disabled={$driveState.busy}>Back up now</button>
                    <button type="button" onclick={disconnectDrive} disabled={$driveState.busy}>Disconnect</button>
                </div>
                {#if $driveState.conflict}
                    <div class="warning">
                        Local and Drive copies differ. Choose a version below to restore, or keep this device’s copy.
                        <button type="button" onclick={() => confirmAction = 'local'} disabled={$driveState.busy}>Keep local copy</button>
                    </div>
                {/if}
                <h3>Backup history</h3>
                {#if $driveState.history.length === 0}<p>No backups found.</p>{/if}
                <div class="history">
                    {#each $driveState.history as revision}
                        <button class:selected={revisionId === revision.id} type="button" onclick={() => selectRevision(revision.id)} disabled={$driveState.busy}>
                            {new Date(revision.createdTime).toLocaleString()}
                        </button>
                    {/each}
                </div>
                {#if revisionId}
                    <div class="actions">
                        <button type="button" onclick={preview} disabled={loadingItems || $driveState.busy}>Preview backup</button>
                        <button type="button" onclick={() => saveBackup()} disabled={$driveState.busy}>Download backup</button>
                        <button type="button" onclick={() => confirmAction = 'restore'} disabled={$driveState.busy}>Restore full backup</button>
                    </div>
                    {#if loadingItems}<p>Loading preview…</p>
                    {:else if previewLoaded}
                        <section class="preview" aria-label="Backup preview">
                            <h3>Backup preview</h3>
                            <p class="hint">Read-only. {items.length} solutions, files and content items.</p>
                            <details><summary>Other saved data</summary><p class="hint">{sections.join(', ') || 'None'}</p></details>
                            <button type="button" onclick={() => confirmAction = 'readable'}>Download readable JSON</button>
                            <label>Search items <input type="search" bind:value={search} placeholder="Search solutions and files" /></label>
                            <label>Preview or restore one item
                            <select bind:value={selection}>
                                <option value="">Choose an item</option>
                                {#each visibleItems as { item, index }}
                                    <option value={String(index)}>{item.label}</option>
                                {/each}
                            </select>
                            </label>
                            {#if selectedItem}
                                <strong>{selectedItem.label}</strong>
                                <pre>{selectedItem.text.slice(0, 200000)}</pre>
                                {#if selectedItem.text.length > 200000}<p class="hint">Preview truncated at 200,000 characters.</p>{/if}
                                <button type="button" disabled={restoreIndices.includes(Number(selection))}
                                    onclick={() => restoreIndices = [...restoreIndices, Number(selection)]}>Add to restore</button>
                            {:else if !visibleItems.length}<p class="hint">No matching items.</p>{/if}
                            {#if restoreIndices.length}
                                <div class="restore-list">
                                    {#each restoreIndices as index}
                                        <div><span>{items[index].label}</span>
                                            <button type="button" aria-label={'Remove ' + items[index].label}
                                                onclick={() => restoreIndices = restoreIndices.filter((i) => i !== index)}>Remove</button>
                                        </div>
                                    {/each}
                                </div>
                                <button type="button" onclick={() => confirmAction = 'selective'} disabled={$driveState.busy}>
                                    Restore selected ({restoreIndices.length})
                                </button>
                            {/if}
                        </section>
                    {/if}
                {/if}
            {/if}
            {#if recoveries.length}
                <h3>Local recovery</h3>
                <div class="history">
                    {#each recoveries as id}
                        <button type="button" disabled={$driveState.busy} onclick={() => { recoveryId = id; confirmAction = 'recovery'; }}>
                            Recover {new Date(id).toLocaleString()}
                        </button>
                    {/each}
                </div>
            {/if}
            {#if confirmAction}
                <div class="warning" role="alert">
                    {confirmAction === 'local' ? 'Save this device’s copy as the newest Drive backup?' :
                        confirmAction === 'readable' ? 'This downloads all backup data as unencrypted JSON. Anyone with the file can read it. Continue?' :
                        'Restore may overwrite matching local data. Continue?'}
                    <div class="actions">
                        <button type="button" onclick={execute}>Confirm</button>
                        <button type="button" onclick={() => confirmAction = null}>Cancel</button>
                    </div>
                </div>
            {/if}
            {#if $driveState.busy}<p role="status">Working…</p>{/if}
            {#if $driveState.message}<p role="status">{$driveState.message}</p>{/if}
            {#if error}<p role="alert">{error}</p>{/if}
        </div>
    </div>
{/if}

<style>
    .overlay { position: fixed; inset: 0; z-index: 2000; background: #0008; display: grid; place-items: center; padding: 16px; }
    .dialog { width: min(540px, 100%); max-height: 85vh; overflow: auto; padding: 24px; border-radius: 12px; background: var(--color-background, Canvas); color: var(--color-text, CanvasText); border: 1px solid #8886; }
    header, .actions { display: flex; align-items: center; gap: 8px; justify-content: space-between; }
    h2, h3 { margin: 0 0 10px; }
    h3 { margin-top: 18px; }
    label { display: grid; gap: 6px; margin: 12px 0; }
    input, select, button { font: inherit; color: inherit; }
    input:not([type=checkbox]), select { padding: 8px; border: 1px solid #8888; background: transparent; border-radius: 6px; width: 100%; }
    button { border: 1px solid #8888; border-radius: 6px; background: transparent; padding: 7px 12px; cursor: pointer; }
    button:disabled { opacity: .55; cursor: default; }
    .check { display: flex; align-items: center; }
    .hint { font-size: .85em; opacity: .75; }
    .warning { margin: 12px 0; padding: 12px; border: 1px solid #c88a32; border-radius: 8px; }
    .history { display: grid; gap: 5px; max-height: 180px; overflow: auto; }
    .selected { border-color: var(--color-primary, #4788ee); }
    .actions { flex-wrap: wrap; margin: 10px 0; }
    .preview { display: grid; gap: 8px; margin-top: 12px; padding: 12px; border: 1px solid #8888; border-radius: 8px; }
    .preview pre { max-height: 300px; overflow: auto; white-space: pre; padding: 10px; border: 1px solid #8886; border-radius: 6px; margin: 0; }
    .preview summary { cursor: pointer; }
    .restore-list div { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 4px 0; }
</style>
