import { describe, expect, it } from 'vitest';
import { openDriveBackup, sealDriveBackup } from './driveBackupCrypto';

describe('Drive backup encryption', () => {
    it('round trips unencrypted and encrypted snapshots', async () => {
        const text = JSON.stringify({ code: 'class Solution {}', note: 'π' });
        expect(await openDriveBackup(await sealDriveBackup(text, ''), '')).toBe(text);
        const sealed = await sealDriveBackup(text, 'correct horse battery staple');
        expect(sealed).not.toContain('class Solution');
        expect(await openDriveBackup(sealed, 'correct horse battery staple')).toBe(text);
        await expect(openDriveBackup(sealed, 'wrong')).rejects.toThrow('decrypt');
    });

    it('rejects unknown formats', async () => {
        await expect(openDriveBackup('{"format":"unknown"}', '')).rejects.toThrow('Unrecognized');
    });
});
