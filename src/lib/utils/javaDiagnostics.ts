// Keep javac's original text available to the raw-output setting.
export function explainJavaDiagnostics(text: string, style: 'friendly' | 'raw'): string {
    if (style === 'raw' || !/\b[\w$]+\.java:\d+: (?:error|warning):/.test(text)) return text;
    const lines = text.split(/\r?\n/);
    const messages: string[] = [];
    for (let i = 0; i < lines.length; i++) {
        const match = lines[i].match(/([\w$]+\.java):(\d+): (error|warning): (.*)/);
        if (!match) continue;
        const [, file, line, severity, detail] = match;
        const context: string[] = [];
        const source = i + 2 < lines.length && /^\s*\^/.test(lines[i + 2])
            ? [lines[i + 1], lines[i + 2]].join('\n') : '';
        for (let j = i + 1; j < lines.length && !/\b[\w$]+\.java:\d+: (?:error|warning):/.test(lines[j]); j++) {
            if (/^\s*(?:symbol|location|required|found|reason):/.test(lines[j])) context.push(lines[j].trim());
            if (/^\s*\^/.test(lines[j])) continue;
        }
        let advice = '';
        if (/^cannot find symbol/.test(detail)) advice = 'Check the spelling and declaration of this name, and whether it is in scope.';
        else if (/incompatible types|cannot be converted to/.test(detail)) advice = 'Check the declared and returned types, or convert the value to the expected type.';
        else if (/';' expected/.test(detail)) advice = 'Add a semicolon at the end of the preceding statement.';
        else if (/'}' expected|\) expected|\] expected/.test(detail)) advice = 'Check that opening and closing delimiters match.';
        else if (/no suitable method|cannot be applied to given types/.test(detail)) advice = 'Check the method name and the number and types of its arguments.';
        else if (/already defined/.test(detail)) advice = 'Rename or remove the duplicate declaration.';
        else if (/unreported exception/.test(detail)) advice = 'Catch the exception or declare it with throws.';
        else if (/non-static .* static context/.test(detail)) advice = 'Access the member through an instance or make it static if appropriate.';
        else if (/illegal start|not a statement|reached end of file/.test(detail)) advice = 'Check the syntax near this line and the preceding statement.';
        const generated = file === 'Main.java' || file === 'DebugDriver.java';
        messages.push(`${severity === 'error' ? 'Error' : 'Warning'} in ${file}, line ${line}${generated ? ' (generated or playground code)' : ''}\n${detail}` +
            (source ? '\n' + source : '') + (context.length ? '\n' + context.join('\n') : '') + (advice ? '\n' + advice : ''));
    }
    return messages.length ? 'Java compiler messages\n\n' + messages.join('\n\n') : text;
}
