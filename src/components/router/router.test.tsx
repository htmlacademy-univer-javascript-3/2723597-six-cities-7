import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { AuthorizationStatus } from '../../constants';
import { makeOffer } from '../../mocks/offer';
import { reducer, type State } from '../../store/reducer';
import { createAppRoutes } from './router';

vi.mock('../map/map', () => ({
  default: () => <div data-testid="map" />,
}));

vi.mock('../../store/api-actions', () => ({
  fetchOffer: () => ({ type: 'offer/fetch' }),
  fetchFavorites: () => ({ type: 'favorites/fetch' }),
}));

const renderRoute = (path: string, preloadedState?: Partial<State>) => {
  const store = configureStore({ reducer, preloadedState });
  const memoryRouter = createMemoryRouter(createAppRoutes(), {
    initialEntries: [path],
  });

  return render(
    <Provider store={store}>
      <RouterProvider router={memoryRouter} />
    </Provider>
  );
};

describe('routing', () => {
  it('renders the main page', () => {
    renderRoute('/');

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
    expect(screen.getByText(/in Paris/)).toBeInTheDocument();
  });

  it('renders the login page', () => {
    renderRoute('/login');

    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('renders the loading state for favorites before authorization is known', () => {
    renderRoute('/favorites');

    expect(screen.getByRole('status', { name: 'Loading offers' })).toBeInTheDocument();
  });

  it('renders favorites for an authorized user', () => {
    renderRoute('/favorites', {
      user: {
        authorizationStatus: AuthorizationStatus.Auth,
        user: {
          name: 'Oliver',
          avatarUrl: 'img/avatar.svg',
          isPro: false,
          email: 'oliver@mail.com',
          token: 'secret-token',
        },
      },
      offers: {
        offers: [],
        favoriteOffers: [makeOffer({ isFavorite: true, title: 'Saved apartment' })],
        isOffersLoading: false,
        isOffersError: false,
        isFavoritesLoading: false,
        isFavoritesError: false,
      },
    });

    expect(screen.getByText('Saved listing')).toBeInTheDocument();
    expect(screen.getByText('Saved apartment')).toBeInTheDocument();
  });

  it('redirects a guest from favorites to the login page', () => {
    renderRoute('/favorites', {
      user: {
        authorizationStatus: AuthorizationStatus.NoAuth,
        user: null,
      },
    });

    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('redirects to the not found page when the offer does not exist', () => {
    renderRoute('/offer/missing', {
      offer: {
        offer: null,
        nearbyOffers: [],
        reviews: [],
        isOfferLoading: false,
        isOfferNotFound: true,
        isOfferError: false,
      },
    });

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
  });

  it('renders the not found page for an unknown route', () => {
    renderRoute('/unknown');

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
  });

  it('renders the not found page for the 404 route', () => {
    renderRoute('/404');

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
  });
});
