import TextField from '@/shared/components/TextField';
import { useState, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router';
import { useAuthContext } from '../context/useAuthContext';
import Button from '@/shared/components/Button';

import { ArrowRight, Lock, Mail, User } from 'lucide-react';

export default function RegisterForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuthContext();
  const navigate = useNavigate();

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError('');

    const data = new FormData(e.target as HTMLFormElement);

    try {
      await register({
        name: data.get('name') as string,
        lastName: data.get('lastName') as string,
        email: data.get('email') as string,
        password: data.get('password') as string,
      });
      navigate('/');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <TextField
        label="Nombre"
        icon={User}
        name="name"
        placeholder="Juan"
        autoComplete="name"
        required
      />

      <TextField
        label="Apellido"
        icon={User}
        name="lastName"
        placeholder="Pérez"
        autoComplete="name"
        required
      />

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
        autoComplete="new-password"
        required
      />

      <TextField
        label="Repetir contraseña"
        icon={Lock}
        name="confirmPassword"
        type="password"
        placeholder="••••••••"
        autoComplete="new-password"
        required
      />

      <Button type="submit" loading={loading} icon={ArrowRight}>
        Crear cuenta
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
