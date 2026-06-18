import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import AppointmentsPage from '../pages/AppointmentsPage';
import ProductsPage from '../pages/ProductsPage';
import CartPage from '../pages/CartPage';
import HistoryPage from '../pages/HistoryPage';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import AdminUsersPage from '../pages/AdminUsersPage';
import AdminPetsPage from '../pages/AdminPetsPage';
import AdminVeterinariansPage from '../pages/AdminVeterinariansPage';
import AdminProductsPage from '../pages/AdminProductsPage';
import AdminInventoryPage from '../pages/AdminInventoryPage';
import AdminAppointmentsPage from '../pages/AdminAppointmentsPage';
import AdminSalesPage from '../pages/AdminSalesPage';
import AdminReportsPage from '../pages/AdminReportsPage';
import NotFoundPage from '../pages/NotFoundPage';
import ProtectedRoute from '../components/ProtectedRoute';
import useAuth from '../hooks/useAuth';

function getLandingPath(user) {
  return user?.role === 'admin' ? '/admin' : '/dashboard';
}

function RootRoute() {
  const { loading, isAuthenticated, user } = useAuth();

  if (loading) {
    return null;
  }

  return <Navigate to={isAuthenticated ? getLandingPath(user) : '/login'} replace />;
}

function LoginRoute() {
  const { loading, isAuthenticated, user } = useAuth();

  if (loading) {
    return null;
  }

  if (isAuthenticated) {
    return <Navigate to={getLandingPath(user)} replace />;
  }

  return <LoginPage />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<RootRoute />} />
        <Route path="home" element={<HomePage />} />
        <Route path="login" element={<LoginRoute />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="services" element={<Navigate to="/appointments" replace />} />
        <Route path="appointments" element={<AppointmentsPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<DashboardPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['admin']} />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="pets" element={<AdminPetsPage />} />
          <Route path="veterinarians" element={<AdminVeterinariansPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="inventory" element={<AdminInventoryPage />} />
          <Route path="appointments" element={<AdminAppointmentsPage />} />
          <Route path="sales" element={<AdminSalesPage />} />
          <Route path="reports" element={<AdminReportsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}