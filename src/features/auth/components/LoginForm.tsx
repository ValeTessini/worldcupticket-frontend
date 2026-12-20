import { useEffect, useState, type SubmitEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import TextField from '@/shared/components/TextField';
import { useAuthContext } from '../context/useAuthContext';
import Button from '@/shared/components/Button';
import { ApiError } from '@/shared/api/client';

import { ArrowRight, Lock, Mail } from 'lucide-react';

const LOGIN_BLOCK_KEY = 'wct_login_block_until';

function initialBlockedUntil() {
  try {
    const raw = localStorage.getItem(LOGIN_BLOCK_KEY);
    const value = raw ? Number(raw) : 0;
    return value > Date.now() ? value : 0;
  } catch {
    return 0;
  }
}

function formatRemaining(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [blockedUntil, setBlockedUntil] = useState(initialBlockedUntil);
  const [clock, setClock] = useState(() => Date.now());
  const { login } = useAuthContext();
  const navigate = useNavigate();

  const blocked = blockedUntil > clock;
  const remainingSeconds = blocked ? Math.max(1, Math.ceil((blockedUntil - clock) / 1000)) : 0;

  useEffect(() => {
    if (!blockedUntil) {
      return;
    }
    function tick() {
      const now = Date.now();
      setClock(now);
      if (blockedUntil <= now) {
        try {
          localStorage.removeItem(LOGIN_BLOCK_KEY);
        } catch {
          // localStorage puede no estar disponible
        }
        setBlockedUntil(0);
        setError('');
      }
    }
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [blockedUntil]);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (blocked) {
      return;
    }
    const data = new FormData(e.currentTarget);
    setLoading(true);
    setError('');

    try {
      await login({
        email: data.get('email') as string,
        password: data.get('password') as string,
      });
      try {
        localStorage.removeItem(LOGIN_BLOCK_KEY);
      } catch {
        // ignorar
      }
      setBlockedUntil(0);
      navigate('/');
    } catch (err) {
      console.error(err);
      if (err instanceof ApiError && err.status === 429) {
        const retryAfter = err.retryAfter ?? 300;
        const until = Date.now() + retryAfter * 1000;
        setBlockedUntil(until);
        setClock(Date.now());
        try {
          localStorage.setItem(LOGIN_BLOCK_KEY, String(until));
        } catch {
          // ignorar
        }
        setError(err.message);
      } else {
        setError(err instanceof Error ? err.message : 'No pudimos iniciar sesión');
      }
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
        disabled={blocked || loading}
      />

      <TextField
        label="Contraseña"
        icon={Lock}
        name="password"
        type="password"
        placeholder="••••••••"
        autoComplete="current-password"
        required
        disabled={blocked || loading}
      />

      <div className="flex justify-end">
        <Link to="/login" className="text-xs text-muted-foreground hover:text-foreground">
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button type="submit" loading={loading} icon={ArrowRight} disabled={blocked}>
        Ingresar
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
      {blocked && (
        <p className="text-sm text-destructive">
          No se pueden ingresar datos durante el bloqueo. Podés volver a intentar en{' '}
          <strong>{formatRemaining(remainingSeconds)}</strong>.
        </p>
      )}
    </form>
  );
}
