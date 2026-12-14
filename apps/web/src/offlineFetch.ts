import { isMediaSavedOffline, readApiCache, saveApiCache, saveMediaOffline } from './offlineStore';
import { API } from './client';
import { checkAndNotifyUpdates } from './mobileNotifications';

const SYNC_ENDPOINTS = [
  '/api/registros',
  '/api/testes',
  '/api/eventos',
  '/api/feedbacks',
  '/api/documentos',
  '/api/projeto-temporada',
  '/api/public/teams/sesi-hortobots-fll',
  '/api/public/teams/under-construction-fll',
  '/api/public/teams/hortobots-obr'
];

const STATIC_OFFLINE_ASSETS = [
  '/bioglow/season-project/equipe-hortobots.jpg',
  '/bioglow/season-project/grafico-comparativo-250hz.webp',
  '/bioglow/season-project/prototipo-beezy-box.jpg',
  '/bioglow/season-project/validacao-especialista-sesi.jpg',
  '/bioglow/season-project/validacao-unesp.jpg'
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
    let isApiCall = false;
    let cacheKey = urlStr;
    let resolvedInput: RequestInfo | URL = input;
    try {
      const parsed = new URL(urlStr, window.location.origin);
      isApiCall = parsed.pathname.startsWith('/api/');
      isApiGet = method === 'GET' && isApiCall;
      cacheKey = `${parsed.pathname}${parsed.search}`;

      // No app nativo (Capacitor), chamadas relativas '/api/...' devem ir para a API de produção
      if (isApiCall && API && typeof input === 'string' && input.startsWith('/api/')) {
        resolvedInput = `${API}${input}`;
      }
    } catch {
      isApiGet = false;
    }

    if (!isApiGet) {
      return nativeFetch(resolvedInput, init);
    }

    try {
      const res = await nativeFetch(resolvedInput, init);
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
    try {
      await navigator.storage?.persist?.();
    } catch {
      // Ignora se navegador não suportar
    }

    await Promise.all(
      SYNC_ENDPOINTS.map(ep => window.fetch(ep).catch(() => null))
    );

    // Garante cache local dos elementos gráficos do Projeto da Temporada
    await Promise.all(
      STATIC_OFFLINE_ASSETS.map(async url => {
        try {
          const already = await isMediaSavedOffline(url);
          if (!already) {
            await saveMediaOffline(url, url.split('/').pop() || 'asset');
          }
        } catch {
          // Ignora erro individual
        }
      })
    );

    // Baixa automaticamente PDFs de competição para acesso offline e verifica notificações
    try {
      const docsRes = await window.fetch('/api/documentos');
      if (docsRes.ok) {
        const docs = await docsRes.json();
        if (Array.isArray(docs)) {
          for (const doc of docs) {
            if (!doc?.id) continue;
            const url = `${API || ''}/api/documentos/download/${doc.id}?v=ptbr_sesi_v3`;
            const already = await isMediaSavedOffline(url);
            if (!already) {
              await saveMediaOffline(url, doc?.title || doc?.name || 'Documento PDF').catch(() => {});
            }
          }
          await checkAndNotifyUpdates('documentos', docs).catch(() => {});
        }
      }
    } catch {
      // Ignora falhas silenciosamente em segundo plano
    }

    // Baixa automaticamente os detalhes individuais de TODOS os registros e testes para abrir 100% offline
    try {
      const [recRes, testRes] = await Promise.all([
        window.fetch('/api/registros').catch(() => null),
        window.fetch('/api/testes').catch(() => null)
      ]);
      if (recRes?.ok) {
        const recs = await recRes.json().catch(() => null);
        if (Array.isArray(recs)) {
          await checkAndNotifyUpdates('records', recs).catch(() => {});
          for (const rec of recs) {
            if (!rec?.id) continue;
            await saveApiCache(`/api/registros/${rec.id}`, rec);
            await window.fetch(`/api/registros/${rec.id}`).catch(() => null);
          }
        }
      }
      if (testRes?.ok) {
        const testes = await testRes.json().catch(() => null);
        if (Array.isArray(testes)) {
          await checkAndNotifyUpdates('testes', testes).catch(() => {});
          for (const t of testes) {
            if (!t?.id) continue;
            await saveApiCache(`/api/testes/${t.id}`, t);
            await window.fetch(`/api/testes/${t.id}`).catch(() => null);
          }
        }
      }
    } catch {
      // Ignora falhas
    }
  };

  window.addEventListener('online', () => { void syncAll(); });
  window.setTimeout(() => { void syncAll(); }, 2500);
}
