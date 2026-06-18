import { Navigate, Outlet } from 'react-router-dom';
import GlassCard from './GlassCard';
import useAuth from '../hooks/useAuth';

export default function ProtectedRoute({ roles }) {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center px-4 py-12">
        <GlassCard className="p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--app-primary)]">Cargando sesión</p>
          <h2 className="mt-3 text-2xl font-black text-[color:var(--app-text)]">Validando acceso</h2>
        </GlassCard>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles?.length && !roles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}