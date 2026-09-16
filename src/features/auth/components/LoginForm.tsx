import { useState, type SubmitEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import TextField from '@/shared/components/TextField';
import { useAuthContext } from '../context/useAuthContext';
import Button from '@/shared/components/Button';

import { ArrowRight, Lock, Mail } from 'lucide-react';

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuthContext();
  const navigate = useNavigate();

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setLoading(true);
    setError('');

    try {
      await login({
        email: data.get('email') as string,
        password: data.get('password') as string,
      });
      navigate('/');
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'No pudimos iniciar sesión');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <TextField
        label="Correo electrónico"
        icon={Mail}
        name="email"
        type="email"
        placeholder="tu@email.com"
        autoComplete="email"
        required
      />

      <TextField
        label="Contraseña"
        icon={Lock}
        name="password"
        type="password"
        placeholder="••••••••"
        autoComplete="current-password"
        required
      />

      <div className="flex justify-end">
        <Link to="/login" className="text-xs text-muted-foreground hover:text-foreground">
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button type="submit" loading={loading} icon={ArrowRight}>
        Ingresar
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
