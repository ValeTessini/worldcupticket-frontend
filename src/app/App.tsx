import { BrowserRouter } from 'react-router';
import AppRouter from '@/app/AppRouter';
import { AuthContextProvider } from '@/features/auth/context/AuthContextProvider';
import { CartContextProvider } from '@/features/cart/context/CartContextProvider';

export default function App() {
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
