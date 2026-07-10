import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';

export function ProtectedRoute() { const { isAuthenticated, loading } = useAuth(); const location = useLocation(); if (loading) return <div className="p-20 text-center">Loading…</div>; return isAuthenticated ? <Outlet /> : <Navigate to="/login" state={{ from: location.pathname }} replace />; }
