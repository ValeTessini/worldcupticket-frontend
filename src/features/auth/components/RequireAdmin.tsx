import { Navigate, Outlet } from 'react-router';
import { LoaderCircle } from 'lucide-react';
import StateCard from '@/shared/components/StateCard';
import { useAuthContext } from '../context/useAuthContext';
import { isAdmin } from '../utils/role';

export default function RequireAdmin() {
  const { isAuthenticated, loading } = useAuthContext();

  if (loading) {
    return (
      <StateCard
        icon={<LoaderCircle className="size-8 animate-spin text-primary" />}
        title="Verificando permisos"
        description="Esto puede tardar unos segundos."
      />
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
