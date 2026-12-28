const encoder = new TextEncoder();
const decoder = new TextDecoder();

function base64(bytes: Uint8Array): string {
    let result = '';
    for (let i = 0; i < bytes.length; i += 8192) {
        result += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return btoa(result);
}

function bytes(value: string): Uint8Array<ArrayBuffer> {
    return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

async function keyFor(passphrase: string, salt: Uint8Array<ArrayBuffer>) {
    const material = await crypto.subtle.importKey('raw', encoder.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt, iterations: 310000, hash: 'SHA-256' }, material,
        { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
    );
}

export async function sealDriveBackup(text: string, passphrase: string): Promise<string> {
    if (!passphrase) return JSON.stringify({ format: 'cojudge-drive-1', text });
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await keyFor(passphrase, salt);
    const encrypted = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoder.encode(text));
    return JSON.stringify({ format: 'cojudge-drive-1', salt: base64(salt), iv: base64(iv), ciphertext: base64(new Uint8Array(encrypted)) });
}

export async function openDriveBackup(envelope: string, passphrase: string): Promise<string> {
    const parsed = JSON.parse(envelope);
    if (parsed?.format !== 'cojudge-drive-1') throw new Error('Unrecognized backup format.');
    if (typeof parsed.text === 'string') return parsed.text;
    if (!passphrase) throw new Error('Enter the backup passphrase to restore this version.');
    try {
        const salt = bytes(parsed.salt);
        const iv = bytes(parsed.iv);
        if (salt.length !== 16 || iv.length !== 12) throw new Error('Invalid encryption parameters.');
        const key = await keyFor(passphrase, salt);
        return decoder.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, bytes(parsed.ciphertext)));
    } catch {
        throw new Error('Could not decrypt this backup. Check the passphrase.');
    }
}
