const keywords = 'abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new private protected public return short static super switch this throw throws try void while'.split(' ');
const types = 'String StringBuilder System Math Integer Long Double Boolean Object Arrays Collections List ArrayList Map HashMap Set HashSet ArrayDeque PriorityQueue Queue Deque TreeMap TreeSet'.split(' ');
const members: Record<string, string[]> = {
    'System.out': ['print', 'println', 'printf'],
    System: ['out', 'err', 'in', 'arraycopy', 'currentTimeMillis', 'nanoTime'],
    Math: ['abs', 'min', 'max', 'sqrt', 'pow', 'floor', 'ceil', 'round'],
    Arrays: ['sort', 'binarySearch', 'fill', 'copyOf', 'equals', 'deepEquals', 'asList', 'toString'],
    Collections: ['sort', 'reverse', 'min', 'max', 'binarySearch', 'emptyList', 'singletonList'],
    String: ['length', 'charAt', 'substring', 'equals', 'indexOf', 'startsWith', 'endsWith', 'toCharArray', 'split', 'trim'],
    StringBuilder: ['append', 'delete', 'insert', 'reverse', 'setCharAt', 'toString', 'length'],
    List: ['add', 'get', 'set', 'remove', 'size', 'isEmpty', 'contains', 'clear'],
    Map: ['put', 'get', 'getOrDefault', 'containsKey', 'remove', 'keySet', 'values', 'entrySet', 'size'],
    Set: ['add', 'contains', 'remove', 'size', 'isEmpty'],
    Queue: ['offer', 'poll', 'peek', 'size', 'isEmpty', 'add'],
    Deque: ['offerFirst', 'offerLast', 'pollFirst', 'pollLast', 'peekFirst', 'peekLast', 'push', 'pop'],
    Integer: ['parseInt', 'valueOf', 'compare', 'MAX_VALUE', 'MIN_VALUE']
};

export function javaSuggestions(source: string, linePrefix: string): string[] {
    const chain = linePrefix.match(/([\w$]+(?:\.[\w$]+)*)\.([\w$]*)$/);
    if (chain) {
        let owner = chain[1];
        if (!members[owner]) {
            const escaped = owner.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const declaration = new RegExp('\\b(String|StringBuilder|List|ArrayList|Map|HashMap|Set|HashSet|Queue|Deque|ArrayDeque|PriorityQueue)(?:\\s*<[^;={}]*>)?\\s+' + escaped + '\\b', 'g');
            const matches = [...source.matchAll(declaration)];
            if (matches.length) {
                owner = matches[matches.length - 1][1];
                if (owner === 'ArrayList') owner = 'List';
                if (owner === 'HashMap') owner = 'Map';
                if (owner === 'HashSet') owner = 'Set';
                if (owner === 'ArrayDeque' || owner === 'PriorityQueue') owner = 'Queue';
            }
        }
        return (members[owner] || []).filter(name => name.toLowerCase().startsWith(chain[2].toLowerCase()));
    }
    const identifiers = source.match(/\b[A-Za-z_$][\w$]*\b/g) || [];
    return [...new Set([...keywords, ...types, ...identifiers])].slice(0, 3000);
}
