import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '../protected-route/protected-route';
import Main from '../main/main';
import Login from '../login/login';
import NotFound from '../not-found/not-found';
import Favorites from '../favorites/favorites';
import OfferPage from '../offer/offer';
import Layout from '../layout/layout';
import { AppRoute } from '../../constants';

export const createAppRoutes = () => [
  {
    element: <ProtectedRoute />,
    children: [
      { path: AppRoute.Favorites, element: <Favorites /> },
    ]
  },
  { path: AppRoute.NotFound, element: <NotFound /> },
  { path: '*', element: <Navigate to={AppRoute.NotFound} replace /> },
  {
    element: <Layout />,
    children: [
      { path: AppRoute.Main, element: <Main /> },
      { path: AppRoute.Login, element: <Login /> },
      { path: `${AppRoute.Offer}/:id`, element: <OfferPage /> },
    ]
  }
];

export const router = createBrowserRouter(createAppRoutes());
