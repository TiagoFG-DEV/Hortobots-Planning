import { useEffect, useState } from 'react';
import { Download, Check } from 'lucide-react';
import { isMediaSavedOffline, saveMediaOffline } from './offlineStore';

interface OfflineMediaButtonProps {
  url: string;
  name: string;
}

export function OfflineMediaButton({ url, name }: OfflineMediaButtonProps) {
  const [saved, setSaved] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    let active = true;
    isMediaSavedOffline(url).then(ok => {
      if (active) setSaved(ok);
    });
    return () => {
      active = false;
    };
  }, [url]);

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (downloading || saved) return;
    setDownloading(true);
    try {
      await saveMediaOffline(url, name);
      setSaved(true);
    } catch {
      // Sem conexão ou erro ao baixar mídia
    } finally {
      setDownloading(false);
    }
  };

  return (
    <button
      type="button"
      className={`offline-media-btn ${saved ? 'saved' : ''}`}
      onClick={handleDownload}
      disabled={downloading || saved}
      title={saved ? 'Salvo para acesso offline' : 'Baixar mídia para acesso offline'}
    >
      {saved ? <Check size={13} /> : <Download size={13} />}
      <span>{saved ? 'Salvo offline' : downloading ? 'Baixando...' : 'Baixar'}</span>
    </button>
  );
}
