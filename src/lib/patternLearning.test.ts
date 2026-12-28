import { describe, expect, it } from 'vitest';
import { learningPatterns } from './patternLearning';

describe('learning patterns', () => {
    it('provides recognition cues for curated techniques', () => {
        expect(learningPatterns('two-sum')).toEqual([
            expect.objectContaining({ id: 'hash-map', label: 'Hash Map', cue: expect.any(String) })
        ]);
    });
    it('omits broad topics and deduplicates aliases', () => {
        expect(learningPatterns('pack/problem', ['Array', 'BFS', 'Breadth First Search']))
            .toHaveLength(1);
        expect(learningPatterns('unknown')).toEqual([]);
    });
});
