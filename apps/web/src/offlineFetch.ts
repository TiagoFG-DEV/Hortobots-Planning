import { isMediaSavedOffline, readApiCache, saveApiCache, saveMediaOffline } from './offlineStore';

const SYNC_ENDPOINTS = [
  '/api/records',
  '/api/testes',
  '/api/events',
  '/api/updates',
  '/api/documents',
  '/api/season-project',
  '/api/bioglow/news',
  '/api/public/teams/sesi-hortobots-fll',
  '/api/public/teams/under-construction-fll',
  '/api/public/teams/hortobots-obr'
];

let installed = false;

export function installOfflineFetch(): void {
  if (installed || typeof window === 'undefined' || typeof window.fetch !== 'function') return;
  installed = true;

  const nativeFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const method = (init?.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
    const urlStr = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;

    let isApiGet = false;
    let cacheKey = urlStr;
    try {
      const parsed = new URL(urlStr, window.location.origin);
      isApiGet = method === 'GET' && parsed.pathname.startsWith('/api/');
      cacheKey = `${parsed.pathname}${parsed.search}`;
    } catch {
      isApiGet = false;
    }

    if (!isApiGet) {
      return nativeFetch(input, init);
    }

    try {
      const res = await nativeFetch(input, init);
      if (res.ok) {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          res.clone().json().then(data => saveApiCache(cacheKey, data)).catch(() => {});
        }
      }
      return res;
    } catch (err) {
      const cached = await readApiCache(cacheKey);
      if (cached !== null) {
        return new Response(JSON.stringify(cached), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'X-Offline-Cache': 'indexeddb'
          }
        });
      }
      throw err;
    }
  };

  // Sincroniza dados principais e PDFs de competição em segundo plano quando há conexão (Wi-Fi ou dados móveis)
  const syncAll = async () => {
    if (!navigator.onLine) return;
    await Promise.all(
      SYNC_ENDPOINTS.map(ep => window.fetch(ep).catch(() => null))
    );

    // Baixa automaticamente PDFs de competição para acesso offline (vídeos e fotos permanecem opcionais)
    try {
      const docsRes = await window.fetch('/api/documents');
      if (docsRes.ok) {
        const docs = await docsRes.json();
        if (Array.isArray(docs)) {
          for (const doc of docs) {
            const url = doc?.fileUrl || doc?.url || (doc?.id ? `/api/documents/${doc.id}/file` : '');
            if (!url) continue;
            const isPdf = String(url).toLowerCase().includes('.pdf') || String(doc?.mimeType || '').includes('pdf') || String(doc?.type || '').toLowerCase().includes('pdf');
            if (!isPdf) continue;
            const already = await isMediaSavedOffline(url);
            if (!already) {
              await saveMediaOffline(url, doc?.title || doc?.name || 'Documento PDF').catch(() => {});
            }
          }
        }
      }
    } catch {
      // Ignora falhas silenciosamente em segundo plano
    }
  };

  window.addEventListener('online', () => { void syncAll(); });
  window.setTimeout(() => { void syncAll(); }, 2500);
}
