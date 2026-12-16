import { useEffect } from 'react';
import { BrowserRouter } from 'react-router';
import AppRouter from '@/app/AppRouter';
import { AuthContextProvider } from '@/features/auth/context/AuthContextProvider';
import { CartContextProvider } from '@/features/cart/context/CartContextProvider';

const PAYMENT_PATHS = ['/payment/success', '/payment/failure', '/payment/pending'];

export default function App() {
  useEffect(() => {
    function handlePaymentReturn(event: MessageEvent) {
      if (event.origin !== window.location.origin) {
        try {
          const hostname = new URL(event.origin).hostname;
          if (!hostname.endsWith('.trycloudflare.com') && !hostname.endsWith('.lhr.life')
            && !hostname.endsWith('.ts.net')) {
            return;
          }
        } catch {
          return;
        }
      }

      const data = event.data as { type?: string; path?: string; search?: string } | null;
      if (!data || data.type !== 'payment-return' || !data.path) {
        return;
      }
      if (!PAYMENT_PATHS.includes(data.path)) {
        return;
      }

      const search = data.search && data.search.startsWith('?') ? data.search : '';
      window.location.href = `${window.location.origin}${data.path}${search}`;
    }

    window.addEventListener('message', handlePaymentReturn);
    return () => window.removeEventListener('message', handlePaymentReturn);
  }, []);

  return (
    <AuthContextProvider>
      <CartContextProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </CartContextProvider>
    </AuthContextProvider>
  );
}
