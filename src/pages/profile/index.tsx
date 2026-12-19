import { useState, type SubmitEvent } from 'react';
import { Mail, Save, User } from 'lucide-react';
import { useAuthContext } from '@/features/auth/context/useAuthContext';
import { updateProfile } from '@/features/auth/api/user';
import TextField from '@/shared/components/TextField';
import Button from '@/shared/components/Button';

export default function ProfilePage() {
  const { user, refreshUser } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await updateProfile({
        name: data.get('name') as string,
        lastName: data.get('lastName') as string,
        email: data.get('email') as string,
      });
      await refreshUser();
      setSuccess('Perfil actualizado correctamente.');
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : 'No pudimos actualizar el perfil. Revisá los datos e intentá nuevamente.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-2xl tracking-wide sm:text-3xl">Mi perfil</h1>
      <p className="mt-1 text-muted-foreground">
        Actualizá tus datos personales y el email con el que iniciás sesión.
      </p>

      <form
        key={`${user?.name}-${user?.lastName}-${user?.email}`}
        className="mt-6 space-y-4 rounded-xl border border-border/60 bg-card p-5"
        onSubmit={handleSubmit}
      >
        <TextField
          label="Nombre"
          icon={User}
          name="name"
          placeholder="Juan"
          autoComplete="given-name"
          defaultValue={user?.name}
          required
        />
        <TextField
          label="Apellido"
          icon={User}
          name="lastName"
          placeholder="Pérez"
          autoComplete="family-name"
          defaultValue={user?.lastName}
          required
        />
        <TextField
          label="Correo electrónico"
          icon={Mail}
          name="email"
          type="email"
          placeholder="tu@email.com"
          autoComplete="email"
          defaultValue={user?.email}
          required
        />

        <Button type="submit" loading={loading} icon={Save}>
          Guardar cambios
        </Button>

        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        {success ? <p className="text-sm text-emerald-400">{success}</p> : null}
      </form>
    </section>
  );
}
