import { describe, expect, it } from 'vitest';
import { backupItems, mergeBackupFile } from './driveBackupView';

describe('backup preview', () => {
    it('lists solutions, individual workspace files and custom content', () => {
        const items = backupItems({
            version: 1,
            data: {
                solutions: { 'two-sum': 'class Solution {}' },
                files: { playground: JSON.stringify([{ fileId: 'f1', fileName: 'Main.java', content: 'hello' }]) }
            },
            content: { 'problems/custom/statement.md': '# Problem' }
        });
        expect(items.map((item) => item.kind)).toEqual(['solution', 'file', 'content']);
        expect(items[1]).toMatchObject({ fileId: 'f1', text: 'hello' });
        expect(items[2].text).toBe('# Problem');
    });

    it('restores one file without replacing other workspace files', () => {
        const existing = JSON.stringify([{ fileId: 'a', content: 'old' }, { fileId: 'b', content: 'keep' }]);
        const incoming = JSON.stringify([{ fileId: 'a', content: 'new' }, { fileId: 'c', content: 'other' }]);
        expect(JSON.parse(mergeBackupFile(existing, incoming, 'a'))).toEqual([
            { fileId: 'a', content: 'new' }, { fileId: 'b', content: 'keep' }
        ]);
        expect(() => mergeBackupFile(existing, incoming, 'missing')).toThrow('missing');
    });
});
