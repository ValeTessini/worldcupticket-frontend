import { ShieldCheck } from 'lucide-react';
import AuthTabs from '@/features/auth/components/AuthTabs';
import RegisterForm from '@/features/auth/components/RegisterForm';

export default function Register() {
  return (
    <div className="w-full max-w-sm">
      <AuthTabs />

      <h1 className="mt-6 font-display text-3xl tracking-wide">Creá tu cuenta</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Guardá tus entradas y seguí a tus selecciones.
      </p>

      <RegisterForm />

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5 text-accent" />
        Tus datos están protegidos y encriptados.
      </p>
    </div>
  );
}
