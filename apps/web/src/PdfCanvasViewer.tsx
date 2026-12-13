import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

interface PdfCanvasViewerProps {
  url: string;
  title?: string;
  className?: string;
}

export function PdfCanvasViewer({ url, title, className }: PdfCanvasViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let pdfDoc: pdfjsLib.PDFDocumentProxy | null = null;

    const renderPdf = async () => {
      if (!url) return;
      setLoading(true);
      setError(null);
      setPageCount(0);

      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }

      try {
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Não foi possível carregar o PDF (HTTP ${res.status}).`);
        }
        const buffer = await res.arrayBuffer();
        if (cancelled) return;

        // Valida assinatura mágica %PDF para nunca renderizar HTML por engano
        const header = new TextDecoder('ascii').decode(buffer.slice(0, 5));
        if (!header.startsWith('%PDF')) {
          throw new Error('O servidor não retornou um arquivo PDF válido.');
        }

        const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
        pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        setPageCount(pdfDoc.numPages);

        const hostWidth = containerRef.current?.clientWidth || window.innerWidth - 32;
        const targetWidth = Math.max(280, Math.min(920, hostWidth - 8));

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
          if (cancelled) break;
          const page = await pdfDoc.getPage(pageNum);
          const unscaledViewport = page.getViewport({ scale: 1 });
          const scale = targetWidth / unscaledViewport.width;
          const outputScale = Math.min(window.devicePixelRatio || 1, 2);
          const viewport = page.getViewport({ scale: scale * outputScale });

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.style.width = `${Math.floor(viewport.width / outputScale)}px`;
          canvas.style.height = `${Math.floor(viewport.height / outputScale)}px`;
          canvas.style.display = 'block';
          canvas.style.margin = '0 auto 12px auto';
          canvas.style.borderRadius = '8px';
          canvas.style.boxShadow = '0 2px 10px rgba(0,0,0,0.35)';
          canvas.style.background = '#ffffff';

          const ctx = canvas.getContext('2d');
          if (ctx) {
            await page.render({ canvasContext: ctx, viewport, canvas }).promise;
          }

          if (!cancelled && containerRef.current) {
            containerRef.current.appendChild(canvas);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Erro ao exibir PDF.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void renderPdf();

    return () => {
      cancelled = true;
      pdfDoc?.destroy().catch(() => {});
    };
  }, [url]);

  return (
    <div
      className={className}
      aria-label={title ? `Visualizador de PDF: ${title}` : 'Visualizador de PDF'}
      style={{
        width: '100%',
        height: '100%',
        overflowY: 'auto',
        overflowX: 'hidden',
        padding: '10px 6px',
        background: '#111612',
        borderRadius: '10px',
        boxSizing: 'border-box'
      }}
    >
      {loading && (
        <div style={{ padding: '1.5rem', textAlign: 'center', color: '#c8e6c9', fontSize: '0.95rem' }}>
          Carregando páginas do PDF...
        </div>
      )}
      {error && (
        <div style={{ padding: '1.5rem', textAlign: 'center', color: '#ffb4ab', fontSize: '0.95rem' }}>
          {error}
        </div>
      )}
      {!loading && !error && pageCount > 0 && (
        <div style={{ textAlign: 'center', color: '#9bb59e', fontSize: '0.78rem', marginBottom: '8px' }}>
          {pageCount} {pageCount === 1 ? 'página' : 'páginas'}
        </div>
      )}
      <div ref={containerRef} />
    </div>
  );
}
