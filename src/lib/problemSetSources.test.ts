import { describe, expect, it } from 'vitest';
import { problemSetGithubSource, personalProblemSet } from './problemSetSources';

describe('problem set GitHub sources', () => {
    it('accepts repository URLs and shorthand with optional refs', () => {
        expect(problemSetGithubSource(' https://github.com/GowthamGthm/cses.git ')).toBe('GowthamGthm/cses');
        expect(problemSetGithubSource('someone/cses@feature/java')).toBe('someone/cses@feature/java');
    });
    it('rejects non-GitHub URLs and paths', () => {
        for (const value of ['https://example.com/a/b', 'https://github.com/a/b/tree/main', '../local', 'a/b@../x'])
            expect(problemSetGithubSource(value)).toBeNull();
        expect(personalProblemSet('runtime-java')).toBeUndefined();
    });
});
