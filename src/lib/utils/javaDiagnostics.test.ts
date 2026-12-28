import { describe, expect, it } from 'vitest';
import { explainJavaDiagnostics } from './javaDiagnostics';
import { javaSuggestions } from './javaSuggestions';

describe('Java compiler explanations', () => {
    const raw = 'Solution.java:4: error: cannot find symbol\n        return total;\n               ^\n  symbol:   variable total\n  location: class Solution\n1 error';
    it('explains a missing name and preserves compiler details', () => {
        const text = explainJavaDiagnostics(raw, 'friendly');
        expect(text).toContain('Solution.java, line 4');
        expect(text).toContain('variable total');
        expect(text).toContain('declaration');
    });
    it('preserves raw output and non-Java errors', () => {
        expect(explainJavaDiagnostics(raw, 'raw')).toBe(raw);
        expect(explainJavaDiagnostics('Time Limit Exceeded', 'friendly')).toBe('Time Limit Exceeded');
    });
});

describe('Java suggestions', () => {
    it('suggests standard library members and inferred collection methods', () => {
        expect(javaSuggestions('', 'System.out.pr')).toContain('println');
        expect(javaSuggestions('Map<String, Integer> counts;', 'counts.get')).toContain('getOrDefault');
    });
    it('includes identifiers from the current document', () => {
        expect(javaSuggestions('int answer = 42;', 'ans')).toContain('answer');
    });
});
