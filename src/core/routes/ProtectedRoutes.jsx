import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { canAccessProtectedRoute } from '../demo/demoPolicy';

export const AdminRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading-screen">Loading...</div>;

  return canAccessProtectedRoute('admin', user) ? <Outlet /> : <Navigate to="/login" replace />;
};

export const AdvocateRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading-screen">Loading...</div>;

  return canAccessProtectedRoute('advocate', user) ? <Outlet /> : <Navigate to="/login" replace />;
};

export const ClientRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading-screen">Loading...</div>;

  return canAccessProtectedRoute('client', user) ? <Outlet /> : <Navigate to="/login" replace />;
};

export const PublicRoute = () => {
  const { user, role, isAuthenticated } = useAuth();

  if (isAuthenticated && user) {
    // Redirect already logged-in users to their respective dashboards
    if (canAccessProtectedRoute('admin', user) && role === 'admin') return <Navigate to="/admin-dashboard" replace />;
    if (canAccessProtectedRoute('advocate', user) && role === 'advocate') return <Navigate to="/advocate-dashboard" replace />;
    if (canAccessProtectedRoute('client', user) && role === 'client') return <Navigate to="/client-dashboard" replace />;
  }

  return <Outlet />;
};
