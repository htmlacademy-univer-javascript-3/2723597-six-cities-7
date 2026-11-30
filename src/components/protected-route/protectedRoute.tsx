import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { AppRoute } from '../../constants';

export const ProtectedRoute = () => {
  const { isAuth, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  if (!isAuth) {
    return <Navigate to={AppRoute.Login} />;
  }

  return <Outlet />;
};
