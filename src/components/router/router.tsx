import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from '../protected-route/protectedRoute';
import Main from '../main/main';
import Login from '../login/login';
import NotFound from '../not-found/notFound';
import Favorites from '../favorites/favorites';
import OfferPage from '../offer/offer';
import Layout from '../layout/layout';
import type { Offer } from '../../types/offer';
import { AppRoute } from '../../constants';

export const router = (offers: Offer[]) => createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      { path: AppRoute.Favorites, element: <Favorites offers={offers} /> },
    ]
  },
  { element: <NotFound />, path: '*' },
  {
    element: <Layout />,
    children: [
      { path: AppRoute.Main, element: <Main offers={offers} /> },
      { path: AppRoute.Login, element: <Login /> },
      { path: `${AppRoute.Offer}/:id`, element: <OfferPage offers={offers} /> },
    ]
  }
]);
