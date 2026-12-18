import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { makeOffer } from '../../mocks/offer';
import { reducer } from '../../store/reducer';
import Favorites from './favorites';

vi.mock('../../store/api-actions', () => ({
  fetchFavorites: () => ({ type: 'favorites/fetch' }),
}));

const renderFavorites = (offersState: {
  favoriteOffers: ReturnType<typeof makeOffer>[];
  isFavoritesLoading: boolean;
  isFavoritesError: boolean;
}) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      offers: {
        offers: [],
        isOffersLoading: false,
        isOffersError: false,
        ...offersState,
      },
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/favorites']}>
        <Routes>
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/" element={<h1>Main page</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('Favorites', () => {
  it('renders a spinner while offers are loading', () => {
    renderFavorites({ favoriteOffers: [], isFavoritesLoading: true, isFavoritesError: false });

    expect(screen.getByRole('status', { name: 'Loading offers' })).toBeInTheDocument();
  });

  it('renders an error when the server is unavailable', () => {
    renderFavorites({ favoriteOffers: [], isFavoritesLoading: false, isFavoritesError: true });

    expect(screen.getByText('Failed to load offers. The server is unavailable.')).toBeInTheDocument();
  });

  it('renders saved offers and opens the main page from the city link', async () => {
    const user = userEvent.setup();
    renderFavorites({
      favoriteOffers: [makeOffer({ isFavorite: true, title: 'Saved apartment' })],
      isFavoritesLoading: false,
      isFavoritesError: false,
    });

    expect(screen.getByRole('heading', { name: 'Saved listing' })).toBeInTheDocument();
    expect(screen.getByText('Saved apartment')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Paris' }));

    expect(screen.getByRole('heading', { name: 'Main page' })).toBeInTheDocument();
  });
});
