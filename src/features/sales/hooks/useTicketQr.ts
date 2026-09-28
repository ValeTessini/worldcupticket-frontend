import { useEffect, useState } from 'react';
import { getTicketQrBlob } from '../api/tickets';

export function useTicketQr(qrCodeUrl: string) {
  const [blobUrl, setBlobUrl] = useState<string>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | undefined;

    async function loadQr() {
      try {
        setLoading(true);
        const blob = await getTicketQrBlob(qrCodeUrl);
        if (cancelled) return;

        objectUrl = URL.createObjectURL(blob);
        setBlobUrl(objectUrl);
      } catch (err) {
        if (cancelled) return;
        console.error(err);
        setError('No se pudo cargar el código QR');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadQr();

    return () => {
      cancelled = true;
      // Libera el blob al desmontar (cerrar el modal): si no, cada apertura
      // acumula un Object URL colgado en memoria.
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [qrCodeUrl]);

  return { blobUrl, loading, error };
}
