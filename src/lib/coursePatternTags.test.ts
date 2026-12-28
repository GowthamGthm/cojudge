import { describe, expect, it } from 'vitest';
import { buildCoursePatternIndex, resolveCoursePatterns } from './coursePatternTags';

describe('course pattern tags', () => {
    it('adds recognized sections across sets without guessing from broad topics', () => {
        const index = buildCoursePatternIndex([
            { info: { 'problems-of-category': { 'sliding-window': ['pack/a'], 'arrays-hashing': ['pack/b'] } } },
            { info: { 'problems-of-category': { 'dp-1d': ['pack/a'], 'dp-2d': ['pack/a'] } } }
        ]);
        expect(resolveCoursePatterns('pack/a', 'array', undefined, index))
            .toEqual(expect.arrayContaining(['arrays', 'sliding-window', 'dynamic-programming']));
        expect(index.get('pack/a')).toHaveLength(2);
        expect(index.has('pack/b')).toBe(false);
    });
});
