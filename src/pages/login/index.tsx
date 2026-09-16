import { ShieldCheck } from 'lucide-react';
import AuthTabs from '@/features/auth/components/AuthTabs';
import LoginForm from '@/features/auth/components/LoginForm';

export default function Login() {
  return (
    <div className="w-full max-w-sm">
      <AuthTabs />

      <h1 className="mt-6 font-display text-3xl tracking-wide">Bienvenido de vuelta</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Ingresá para ver y gestionar tus entradas.
      </p>

      <LoginForm />

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5 text-accent" />
        Tus datos están protegidos y encriptados.
      </p>
    </div>
  );
}
