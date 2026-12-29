export const PERSONAL_PROBLEM_SETS = [
    { id: 'basic-50', name: 'Basic 50' },
    { id: 'cses', name: 'CSES Problem Set' },
    { id: 'leetcode-1000', name: 'LeetCode 1000' },
    { id: 'neetcode-250', name: 'NeetCode 250' }
] as const;

export function personalProblemSet(id: unknown) {
    return PERSONAL_PROBLEM_SETS.find((set) => set.id === id);
}

// Accept GitHub repository URLs and owner/repo, optionally pinned with @ref.
export function problemSetGithubSource(value: unknown): string | null {
    if (typeof value !== 'string') return null;
    const source = value.trim();
    const match = /^(?:https:\/\/github\.com\/)?([a-zA-Z0-9-]+)\/([a-zA-Z0-9._-]+?)(?:\.git)?\/?(?:@([a-zA-Z0-9._/-]+))?$/i.exec(source);
    if (!match || match[2] === '.' || match[2] === '..' || match[3]?.split('/').some((part) => !part || part === '.' || part === '..')) return null;
    return `${match[1]}/${match[2]}${match[3] ? `@${match[3]}` : ''}`;
}
