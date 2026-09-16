import { Outlet } from 'react-router';
import AuthAside from './components/AuthAside';

export default function AuthLayout() {
  return (
    <main className="flex min-h-screen">
      <AuthAside />
      <div className="flex w-full items-center justify-center p-6 lg:w-1/2">
        <Outlet />
      </div>
    </main>
  );
}
