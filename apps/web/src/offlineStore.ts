import { openDB, type IDBPDatabase } from 'idb';

const DB_NAME = 'hortobots-offline-v1';
const DB_VERSION = 1;

export interface CachedMediaEntry {
  url: string;
  name: string;
  mimeType: string;
  blob: Blob;
  savedAt: number;
}

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDb(): Promise<IDBPDatabase> {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('apiCache')) {
          db.createObjectStore('apiCache', { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains('mediaCache')) {
          db.createObjectStore('mediaCache', { keyPath: 'url' });
        }
      }
    });
  }
  return dbPromise;
}

export async function saveApiCache(key: string, data: unknown): Promise<void> {
  try {
    const db = await getDb();
    await db.put('apiCache', { key, data, updatedAt: Date.now() });
  } catch {
    // Ignora falhas de quota em modo privado
  }
}

export async function readApiCache<T = unknown>(key: string): Promise<T | null> {
  try {
    const db = await getDb();
    const row = await db.get('apiCache', key);
    return row ? (row.data as T) : null;
  } catch {
    return null;
  }
}

export async function saveMediaOffline(url: string, name: string): Promise<CachedMediaEntry> {
  const res = await fetch(url, { mode: 'cors' });
  if (!res.ok) throw new Error(`Falha ao baixar mídia (${res.status})`);
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (ct.includes('text/html')) {
    throw new Error('Conteúdo HTML inesperado em vez de arquivo/mídia.');
  }
  const blob = await res.blob();
  if (blob.type.toLowerCase().includes('text/html')) {
    throw new Error('Blob HTML inesperado em vez de arquivo/mídia.');
  }
  const entry: CachedMediaEntry = {
    url,
    name,
    mimeType: blob.type || 'application/octet-stream',
    blob,
    savedAt: Date.now()
  };
  const db = await getDb();
  await db.put('mediaCache', entry);
  return entry;
}

export async function getMediaOffline(url: string): Promise<CachedMediaEntry | null> {
  try {
    const db = await getDb();
    return (await db.get('mediaCache', url)) || null;
  } catch {
    return null;
  }
}

export async function isMediaSavedOffline(url: string): Promise<boolean> {
  const entry = await getMediaOffline(url);
  return Boolean(entry);
}
