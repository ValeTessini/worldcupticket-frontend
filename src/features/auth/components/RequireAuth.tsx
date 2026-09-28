import { Navigate, Outlet } from 'react-router';
import { LoaderCircle } from 'lucide-react';
import StateCard from '@/shared/components/StateCard';
import { useAuthContext } from '../context/useAuthContext';

export default function RequireAuth() {
  const { isAuthenticated, loading } = useAuthContext();

  // Mientras se resuelve el usuario a partir del token guardado, no
  // redirigimos todavía: un F5 sobre una ruta protegida estando realmente
  // logueado no debe mandar al usuario a /login por error.
  if (loading) {
    return (
      <StateCard
        icon={<LoaderCircle className="size-8 animate-spin text-primary" />}
        title="Verificando tu sesión"
        description="Esto puede tardar unos segundos."
      />
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
