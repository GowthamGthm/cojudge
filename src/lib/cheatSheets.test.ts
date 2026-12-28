import { describe, expect, it } from 'vitest';
import { cheatSheets } from './cheatSheets';

describe('syntax cheat sheets', () => {
    it('covers every judge language and JavaScript', () => {
        for (const language of ['java', 'cpp', 'python', 'typescript', 'php', 'csharp', 'rust', 'go', 'javascript']) {
            const sheet = cheatSheets[language];
            expect(sheet?.label).toBeTruthy();
            expect(sheet.sections.length).toBeGreaterThanOrEqual(6);
            expect(new Set(sheet.sections.map((s) => s.title)).size).toBe(sheet.sections.length);
            expect(sheet.sections.every((s) => s.code.trim().length > 0)).toBe(true);
        }
    });
});
