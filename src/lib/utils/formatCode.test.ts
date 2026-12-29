import { describe, expect, it } from 'vitest';
import { formatCode } from './formatCode';

describe('SQL formatting', () => {
    it('formats SQLite queries with the editor indentation', async () => {
        const result = await formatCode('with totals as (select user_id, count(*) as n from orders group by user_id) select * from totals where n > 2;', 'sql', 4, true);
        expect(result).toContain('WITH');
        expect(result).toContain('    SELECT');
        expect(result).toContain('GROUP BY');
        expect(await formatCode(result!, 'sql', 4, true)).toBe(result);
    });

    it('preserves SQL comments and quoted text', async () => {
        const result = await formatCode("-- sample\nselect 'select from' as text from items where name = 'O''Brien';", 'sql', 2, true);
        expect(result).toContain('-- sample');
        expect(result).toContain("'select from'");
        expect(result).toContain("'O''Brien'");
    });
});
