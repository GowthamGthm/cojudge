export async function formatCode(source: string, language: string, width: number, spaces: boolean): Promise<string | null> {
    switch (language) {
        case 'sql': {
            const { format } = await import('sql-formatter');
            return format(source, { language: 'sqlite', keywordCase: 'upper', tabWidth: width, useTabs: !spaces });
        }
        case 'java':
        case 'cpp':
        case 'csharp': {
            const clang = await import('@wasm-fmt/clang-format/vite');
            await clang.default();
            const style = JSON.stringify({ BasedOnStyle: 'LLVM', IndentWidth: width, UseTab: spaces ? 'Never' : 'Always',
                AllowShortFunctionsOnASingleLine: 'None', AllowShortIfStatementsOnASingleLine: 'Never' });
            const filename = language === 'java' ? 'Main.java' : language === 'cpp' ? 'main.cpp' : 'main.cs';
            return clang.format(source, filename, style);
        }
        case 'python': {
            const ruff = await import('@wasm-fmt/ruff_fmt/vite');
            await ruff.default();
            return ruff.format(source, 'main.py', { indent_style: spaces ? 'space' : 'tab', indent_width: width });
        }
        case 'go': {
            const go = await import('@wasm-fmt/gofmt/vite');
            await go.default();
            return go.format(source, 'main.go');
        }
        case 'rust': {
            const { formatRust } = await import('./formatRust');
            return formatRust(source, width, spaces);
        }
        case 'php': {
            const [prettier, php] = await Promise.all([import('prettier/standalone'), import('@prettier/plugin-php/standalone')]);
            const hasTag = /^\s*<\?(?:php|=)/i.test(source);
            const formatted = await prettier.format(hasTag ? source : '<?php\n' + source, {
                parser: 'php', plugins: [php.default], phpVersion: '8.3', tabWidth: width, useTabs: !spaces, endOfLine: 'auto'
            });
            return hasTag ? formatted : formatted.replace(/^<\?php\s*\n/, '');
        }
        case 'typescript': {
            const [prettier, typescript, estree] = await Promise.all([
                import('prettier/standalone'), import('prettier/plugins/typescript'), import('prettier/plugins/estree')
            ]);
            return prettier.format(source, { parser: 'typescript', plugins: [typescript, estree],
                tabWidth: width, useTabs: !spaces, endOfLine: 'auto' });
        }
        default: return null;
    }
}
