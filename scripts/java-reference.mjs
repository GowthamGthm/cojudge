// Mask comments and literals while retaining offsets for balanced brace matching.
function maskJava(source) {
  return source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,
    match => match.replace(/[^\n]/g, ' '));
}
function closingBrace(mask, start) {
  let depth = 0;
  for (let i = start; i < mask.length; i++) {
    if (mask[i] === '{') depth++;
    if (mask[i] === '}' && --depth === 0) return i;
  }
  throw new Error('Unbalanced Java braces');
}
function removeUnusedPrivateMethods(source) {
  for (;;) {
    const mask = maskJava(source);
    const declaration = /\bclass\s+(Marker|Solution|Main)\b[^{}]*\{/.exec(mask);
    if (!declaration) return source;
    const open = mask.indexOf('{', declaration.index);
    const close = closingBrace(mask, open);
    let depth = 1, removal;
    for (let i = open + 1; i < close; i++) {
      if (depth === 1 && mask.startsWith('private', i) && !/[\w$]/.test(mask[i - 1])) {
        const match = /^private\s+(?:(?:static|final|synchronized)\s+)*[\w$<>\[\],.? ]+?\s+(\w+)\s*\([^;{}]*\)\s*(?:throws\s+[\w$., ]+)?\s*\{/.exec(mask.slice(i));
        if (match) {
          const end = closingBrace(mask, i + match[0].lastIndexOf('{'));
          const outside = mask.slice(0, i) + mask.slice(end + 1);
          if (!new RegExp('\\b' + match[1] + '\\b').test(outside)) {
            removal = [i, end + 1];
            break;
          }
        }
      }
      if (mask[i] === '{') depth++;
      if (mask[i] === '}') depth--;
    }
    if (!removal) return source;
    source = source.slice(0, removal[0]) + source.slice(removal[1]);
  }
}
export function extractJava(source) {
  const mask = maskJava(source);
  const declaration = /\bclass\s+(Marker|Solution|Main)\b[^{}]*\{/.exec(mask);
  if (!declaration) throw new Error('No reference class found');
  const open = mask.indexOf('{', declaration.index);
  const close = closingBrace(mask, open);
  const removals = [];
  let depth = 1;
  for (let i = open + 1; i < close; i++) {
    if (depth === 1) {
      const match = /^(?:(?:public|private|protected|static|final|synchronized)\s+)*boolean\s+isCorrect\s*\(/.exec(mask.slice(i));
      if (match && (i === open + 1 || !/[\w$]/.test(mask[i - 1]))) {
        const body = mask.indexOf('{', i + match[0].length);
        if (body < 0 || body >= close) throw new Error('Invalid isCorrect method');
        const end = closingBrace(mask, body);
        removals.push([i, end + 1]);
        i = end;
        continue;
      }
    }
    if (mask[i] === '{') depth++;
    if (mask[i] === '}') depth--;
  }
  let result = source.slice(0, close + 1);
  for (const [start, end] of removals.reverse()) result = result.slice(0, start) + result.slice(end);
  if (declaration[1] === 'Marker') {
    result = result.replace(/\b(?:public\s+)?class\s+(Marker|Main)\b/, 'class Solution');
    result = result.replace(/\b(Marker|Main)\s*\(/g, 'Solution(');
  }
  result = removeUnusedPrivateMethods(result);
  return result.trim().replace(/\n[ \t]*\n(?:[ \t]*\n)+/g, '\n\n');
}

