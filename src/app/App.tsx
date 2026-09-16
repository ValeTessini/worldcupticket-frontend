import { BrowserRouter } from 'react-router';
import AppRouter from '@/app/AppRouter';
import { AuthContextProvider } from '@/features/auth/context/AuthContextProvider';

export default function App() {
  return (
    <AuthContextProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AuthContextProvider>
  );
}
