<script lang="ts">
    import {
        driveState, connectDrive, disconnectDrive, setDriveAuto, backupToDrive,
        restoreFromDrive, keepLocalOnDrive, driveRestoreItems, localRecoveryHistory, restoreLocalRecovery
    } from '$lib/driveBackup';

    export let open = false;
    export let onClose: () => void = () => {};
    let passphrase = '';
    let revisionId = '';
    let items: Array<{ kind: 'solution' | 'file' | 'content'; id: string }> = [];
    let selection = '';
    let confirmAction: 'restore' | 'local' | 'selective' | 'recovery' | null = null;
    let recoveries: number[] = [];
    let recoveryId = 0;
    let wasOpen = false;
    $: if (open && !wasOpen) {
        wasOpen = true;
        void localRecoveryHistory().then((ids) => recoveries = ids).catch(() => recoveries = []);
    } else if (!open) wasOpen = false;
    let error = '';
    let loadingItems = false;

    async function connect() {
        error = '';
        await connectDrive(passphrase);
        passphrase = '';
    }
    async function inspect(id: string) {
        revisionId = id;
        selection = '';
        items = [];
        error = '';
        loadingItems = true;
        try { items = await driveRestoreItems(id); }
        catch (e) { error = e instanceof Error ? e.message : String(e); }
        finally { loadingItems = false; }
    }
    async function execute() {
        const action = confirmAction;
        confirmAction = null;
        if (action === 'local') await keepLocalOnDrive();
        if (action === 'restore') await restoreFromDrive(revisionId);
        if (action === 'selective' && selection !== '') await restoreFromDrive(revisionId, items[Number(selection)]);
        if (action === 'recovery') await restoreLocalRecovery(recoveryId);
    }
    function close() {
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
                <button type="button" onclick={connect} disabled={$driveState.busy}>{$driveState.locked ? 'Unlock backup' : 'Connect Google Drive'}</button>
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
                        <button class:selected={revisionId === revision.id} type="button" onclick={() => inspect(revision.id)} disabled={$driveState.busy}>
                            {new Date(revision.createdTime).toLocaleString()}
                        </button>
                    {/each}
                </div>
                {#if revisionId}
                    <div class="actions">
                        <button type="button" onclick={() => confirmAction = 'restore'} disabled={$driveState.busy}>Restore full backup</button>
                    </div>
                    {#if loadingItems}<p>Loading items…</p>
                    {:else if items.length}
                        <label>Restore one item
                            <select bind:value={selection}>
                                <option value="">Choose an item</option>
                                {#each items as item, index}
                                    <option value={String(index)}>{item.kind}: {item.id}</option>
                                {/each}
                            </select>
                        </label>
                        <button type="button" onclick={() => confirmAction = 'selective'} disabled={selection === '' || $driveState.busy}>Restore selected</button>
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
                    {confirmAction === 'local' ? 'Save this device’s copy as the newest Drive backup?' : 'Restore may overwrite matching local data. Continue?'}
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
</style>
