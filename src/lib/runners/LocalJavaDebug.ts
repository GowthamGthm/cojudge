import fs from 'node:fs/promises';
import path from 'node:path';
import { LocalWorkspace } from './LocalWorkspace';
import { JAVA_DEBUG_DRIVER } from './JavaDebugDriver';
import { LOCAL_JAVAC_ARGS, LOCAL_JAVA_ARGS } from '$lib/utils/javaUtil';
import type { DebugState } from './DebugRunner';

// Each session has its own workspace and file protocol. The JDI driver launches
// the debuggee with the same JDK and working directory as the driver.
export class LocalJavaDebug {
    private child?: ReturnType<LocalWorkspace['spawnTool']>;
    private failure = '';
    private ended = false;
    private disposed = false;
    private terminal?: DebugState;
    private timer?: ReturnType<typeof setTimeout>;

    private constructor(private ws: LocalWorkspace) {}

    static async start(ws: LocalWorkspace, files: Record<string, string>, lines: number[],
        mainClass: string, sourceFile: string, stdin = ''): Promise<LocalJavaDebug> {
        const debug = new LocalJavaDebug(ws);
        try {
            const driver = JAVA_DEBUG_DRIVER
                .replaceAll('/tmp/cojudge_debug_state.json', 'cojudge_debug_state.json')
                .replaceAll('/tmp/cojudge_debug_cmd.json', 'cojudge_debug_cmd.json')
                .replaceAll('/tmp/cojudge_eval_result.json', 'cojudge_eval_result.json')
                .replace('"-cp /app"', '"-cp ."');
            await ws.writeFiles({ ...files, 'DebugDriver.java': driver });
            const compile = await ws.exec('javac', [...LOCAL_JAVAC_ARGS, '-g', ...(await ws.listFiles('.java'))], 60);
            if (compile.exitCode !== 0) throw new Error('Compilation failed:\n' + (compile.stderr || compile.stdout));
            const child = ws.spawnTool('java', [...LOCAL_JAVA_ARGS, '--add-modules', 'jdk.jdi',
                '-cp', '.', 'DebugDriver', lines.join(','), mainClass, sourceFile]);
            debug.child = child;
            child.stdout.resume();
            child.stderr.on('data', (chunk: Buffer) => {
                if (debug.failure.length < 65536) debug.failure += chunk.toString('utf8');
            });
            child.stdin.on('error', () => {});
            child.stdin.end(stdin);
            child.on('error', error => { debug.failure = error.message; debug.ended = true; });
            child.on('close', () => { debug.ended = true; });
            // Bound abandoned sessions, including those left paused.
            debug.timer = setTimeout(() => { void debug.dispose(); }, 30 * 60 * 1000);
            debug.timer.unref();
            return debug;
        } catch (error) {
            await debug.dispose();
            throw error;
        }
    }

    private file(name: string) { return path.join(this.ws.dir, name); }

    async state(): Promise<DebugState> {
        if (this.terminal) return this.terminal;
        try {
            const state = JSON.parse(await fs.readFile(this.file('cojudge_debug_state.json'), 'utf8')) as DebugState;
            if (state.status === 'completed' || state.status === 'error' || state.status === 'stopped') {
                this.terminal = state;
            }
            if (this.ended && state.status !== 'completed' && state.status !== 'error' && state.status !== 'stopped') {
                this.terminal = { ...state, status: 'error', error: this.failure || 'Java debugger exited unexpectedly.' };
                return this.terminal;
            }
            return state;
        } catch {
            if (this.ended || this.disposed) return this.terminal = {
                status: 'error', error: this.failure || 'Java debugger stopped before producing a state.'
            };
            return { status: 'running' };
        }
    }

    async command(action: string, extra: Record<string, unknown> = {}) {
        if (action === 'continue' || action === 'step' || action === 'stop') {
            await fs.writeFile(this.file('cojudge_debug_state.json'), JSON.stringify({ status: 'running' }));
        }
        const temp = this.file('cojudge_debug_cmd.tmp');
        await fs.writeFile(temp, JSON.stringify({ action, ...extra }));
        await fs.rename(temp, this.file('cojudge_debug_cmd.json'));
    }

    async wait(): Promise<DebugState> {
        const until = Date.now() + 10000;
        while (Date.now() < until) {
            const state = await this.state();
            if (state.status !== 'running') return state;
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        return { status: 'running' };
    }

    async clearEval() { await fs.rm(this.file('cojudge_eval_result.json'), { force: true }); }
    async evalResult(): Promise<{ value?: string; error?: string } | null> {
        try { return JSON.parse(await fs.readFile(this.file('cojudge_eval_result.json'), 'utf8')); }
        catch { return null; }
    }

    async dispose() {
        if (this.disposed) return;
        this.disposed = true;
        if (this.timer) clearTimeout(this.timer);
        if (this.child && !this.ended) this.ws.stopProcess(this.child.pid);
        await this.ws.dispose();
    }
}
