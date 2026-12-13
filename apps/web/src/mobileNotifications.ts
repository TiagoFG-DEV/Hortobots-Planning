import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

export type NotificationCategory = 'records' | 'testes' | 'documentos' | 'noticias';

const STORAGE_PREFIX = 'hortobots-notify-seen-v1:';

const CATEGORY_TITLES: Record<NotificationCategory, string> = {
  records: 'Novo registro no Hortobots Planning',
  testes: 'Novo teste de robô cadastrado',
  documentos: 'Novo PDF de competição disponível',
  noticias: 'Nova notícia de biologia no Portal BIOGLOW'
};

export async function requestMobileNotificationPermission(): Promise<boolean> {
  if (typeof window === 'undefined') return false;
  if (Capacitor.isNativePlatform()) {
    try {
      const perm = await LocalNotifications.checkPermissions();
      if (perm.display === 'granted') return true;
      const req = await LocalNotifications.requestPermissions();
      return req.display === 'granted';
    } catch {
      return false;
    }
  }
  if ('Notification' in window) {
    if (Notification.permission === 'granted') return true;
    if (Notification.permission === 'default') {
      const res = await Notification.requestPermission().catch(() => 'denied');
      return res === 'granted';
    }
  }
  return false;
}

export async function notifyUser(title: string, body: string, idSeed = Date.now()): Promise<void> {
  if (typeof window === 'undefined') return;
  const id = Math.abs(Math.floor(idSeed % 2147483000)) || 1;
  if (Capacitor.isNativePlatform()) {
    try {
      const perm = await LocalNotifications.checkPermissions();
      if (perm.display !== 'granted') return;
      await LocalNotifications.schedule({
        notifications: [
          {
            id,
            title,
            body,
            schedule: { at: new Date(Date.now() + 250) }
          }
        ]
      });
    } catch {
      // Ignora falhas de permissão/agendamento
    }
    return;
  }
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, { body });
    } catch {
      // Ignora em navegadores sem suporte direto
    }
  }
}

export async function checkAndNotifyUpdates(
  category: NotificationCategory,
  items: Array<{ id?: string; title?: string; name?: string; link?: string }>
): Promise<void> {
  if (typeof window === 'undefined' || !Array.isArray(items) || items.length === 0) return;
  const key = `${STORAGE_PREFIX}${category}`;
  const currentIds = items.map(i => String(i.id || i.link || i.title || i.name || '')).filter(Boolean);
  if (currentIds.length === 0) return;

  let prevRaw: string | null = null;
  try {
    prevRaw = localStorage.getItem(key);
  } catch {
    return;
  }

  // Primeira sincronização apenas registra a linha de base sem spammar notificações
  if (!prevRaw) {
    try {
      localStorage.setItem(key, JSON.stringify(currentIds));
    } catch {
      // Ignora quota
    }
    return;
  }

  try {
    const prevSet = new Set<string>(JSON.parse(prevRaw));
    const added = items.filter(i => {
      const id = String(i.id || i.link || i.title || i.name || '');
      return id && !prevSet.has(id);
    });

    if (added.length > 0) {
      const firstLabel = added[0]?.title || added[0]?.name || 'Confira no aplicativo';
      const body =
        added.length === 1
          ? String(firstLabel)
          : `${added.length} novos itens adicionados (ex.: ${firstLabel})`;
      await notifyUser(CATEGORY_TITLES[category], body, Date.now());
    }

    localStorage.setItem(key, JSON.stringify(currentIds));
  } catch {
    // Ignora erro de parse/storage
  }
}
