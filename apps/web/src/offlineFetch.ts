import { readApiCache, saveApiCache } from './offlineStore';

const SYNC_ENDPOINTS = [
  '/api/records',
  '/api/testes',
  '/api/events',
  '/api/updates',
  '/api/banners',
  '/api/documents',
  '/api/season-project',
  '/api/bioglow/news'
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

  // Sincroniza dados principais em segundo plano quando há conexão
  const syncAll = () => {
    if (!navigator.onLine) return;
    SYNC_ENDPOINTS.forEach(ep => {
      window.fetch(ep).catch(() => {});
    });
  };

  window.addEventListener('online', syncAll);
  window.setTimeout(syncAll, 2500);
}
