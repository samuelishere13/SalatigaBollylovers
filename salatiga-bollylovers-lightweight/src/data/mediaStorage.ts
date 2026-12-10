const DB_NAME = 'salatiga-bollylovers-media';
const DB_VERSION = 1;
const STORE_NAME = 'uploaded-media';
const MEDIA_PREFIX = 'sbc-idb://';

const objectUrlCache = new Map<string, string>();
let databasePromise: Promise<IDBDatabase> | null = null;

function openMediaDatabase(): Promise<IDBDatabase> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.reject(new Error('Browser ini tidak mendukung penyimpanan media. Gunakan Chrome, Edge, atau Firefox versi terbaru.'));
  }

  if (!databasePromise) {
    databasePromise = new Promise((resolve, reject) => {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Tidak dapat membuka penyimpanan media.'));
      request.onblocked = () => reject(new Error('Penyimpanan media sedang digunakan tab lain. Tutup tab website yang lama lalu coba lagi.'));
    }).catch((error) => {
      databasePromise = null;
      throw error;
    });
  }

  return databasePromise;
}

function makeMediaId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Save an uploaded File as a Blob in IndexedDB and return a small reference for localStorage. */
export async function saveMediaFile(file: File): Promise<string> {
  const db = await openMediaDatabase();
  const id = makeMediaId();

  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).put(file, id);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error('Gagal menyimpan file.'));
    transaction.onabort = () => reject(transaction.error || new Error('Penyimpanan file dibatalkan.'));
  });

  return `${MEDIA_PREFIX}${id}`;
}

/** Resolve an IndexedDB reference to a browser object URL. Ordinary website URLs are returned unchanged. */
export async function resolveMediaUrl(reference: string | undefined | null): Promise<string> {
  if (!reference) return '';
  if (!reference.startsWith(MEDIA_PREFIX)) return reference;

  const cached = objectUrlCache.get(reference);
  if (cached) return cached;

  const db = await openMediaDatabase();
  const id = reference.slice(MEDIA_PREFIX.length);
  const file = await new Promise<Blob | undefined>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const request = transaction.objectStore(STORE_NAME).get(id);
    request.onsuccess = () => resolve(request.result as Blob | undefined);
    request.onerror = () => reject(request.error || new Error('File media tidak dapat dibaca.'));
  });

  if (!file) return '';
  const objectUrl = URL.createObjectURL(file);
  objectUrlCache.set(reference, objectUrl);
  return objectUrl;
}

/** Remove a stored upload when an admin explicitly removes/replaces it. */
export async function deleteStoredMedia(reference: string | undefined | null): Promise<void> {
  if (!reference?.startsWith(MEDIA_PREFIX)) return;
  const cached = objectUrlCache.get(reference);
  if (cached) {
    URL.revokeObjectURL(cached);
    objectUrlCache.delete(reference);
  }

  const db = await openMediaDatabase();
  const id = reference.slice(MEDIA_PREFIX.length);
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    transaction.objectStore(STORE_NAME).delete(id);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error('File media tidak dapat dihapus.'));
  });
}
