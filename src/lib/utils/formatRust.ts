import wasmUrl from '@dprint/rustfmt/plugin.wasm?url';
import { createFromWasmModule } from '@dprint/formatter';

let formatter: ReturnType<typeof createFromWasmModule> | undefined;

export async function formatRust(source: string, width: number, spaces: boolean) {
    if (!formatter) {
        const response = await fetch(wasmUrl);
        if (!response.ok) throw new Error('Could not load the Rust formatter.');
        formatter = createFromWasmModule(await WebAssembly.compile(await response.arrayBuffer()));
    }
    formatter.setConfig({ indentWidth: width, useTabs: !spaces }, { edition: '2021' });
    return formatter.formatText({ filePath: 'main.rs', fileText: source });
}
