type Recovery<T> = { id: number; value: T; hash: string };

function database(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('cojudge-local-recovery', 1);
        request.onupgradeneeded = () => request.result.createObjectStore('copies', { keyPath: 'id' });
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

export async function recoveryCopies<T>(): Promise<Recovery<T>[]> {
    const db = await database();
    return new Promise((resolve, reject) => {
        const tx = db.transaction('copies', 'readonly');
        const request = tx.objectStore('copies').getAll();
        request.onsuccess = () => resolve((request.result as Recovery<T>[]).sort((a, b) => b.id - a.id));
        request.onerror = () => reject(request.error);
        tx.oncomplete = () => db.close();
    });
}

export async function saveRecovery<T>(value: T, hash: string) {
    const copies = await recoveryCopies<T>();
    if (copies[0]?.hash === hash) return;
    const db = await database();
    await new Promise<void>((resolve, reject) => {
        const tx = db.transaction('copies', 'readwrite');
        const store = tx.objectStore('copies');
        store.put({ id: Math.max(Date.now(), (copies[0]?.id ?? 0) + 1), value, hash });
        for (const copy of copies.slice(2)) store.delete(copy.id);
        tx.oncomplete = () => { db.close(); resolve(); };
        tx.onerror = () => { db.close(); reject(tx.error); };
    });
}
