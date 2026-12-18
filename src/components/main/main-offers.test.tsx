import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { makeOffer } from '../../mocks/offer';
import { reducer } from '../../store/reducer';
import MainOffers from './main-offers';

vi.mock('../map/map', () => ({
  default: () => <div data-testid="map" />,
}));

describe('MainOffers', () => {
  it('renders a spinner while offers are loading', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        offers: {
          offers: [],
          isOffersLoading: true,
          isOffersError: false,
          favoriteOffers: [],
          isFavoritesLoading: false,
          isFavoritesError: false,
        },
      },
    });

    render(
      <Provider store={store}>
        <MainOffers />
      </Provider>
    );

    expect(screen.getByRole('status', { name: 'Loading offers' })).toBeInTheDocument();
  });

  it('renders an error when the server is unavailable', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        offers: {
          offers: [],
          isOffersLoading: false,
          isOffersError: true,
          favoriteOffers: [],
          isFavoritesLoading: false,
          isFavoritesError: false,
        },
      },
    });

    render(
      <Provider store={store}>
        <MainOffers />
      </Provider>
    );

    expect(screen.getByText('Failed to load offers. The server is unavailable.')).toBeInTheDocument();
  });

  it('renders an empty state when the city has no offers', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        offers: {
          offers: [],
          isOffersLoading: false,
          isOffersError: false,
          favoriteOffers: [],
          isFavoritesLoading: false,
          isFavoritesError: false,
        },
      },
    });

    render(
      <Provider store={store}>
        <MainOffers />
      </Provider>
    );

    expect(screen.getByText('No places to stay available')).toBeInTheDocument();
    expect(screen.getByText('We could not find any property available at the moment in Paris')).toBeInTheDocument();
  });

  it('renders offers for the selected city', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        offers: {
          offers: [makeOffer({ title: 'Paris apartment' })],
          isOffersLoading: false,
          isOffersError: false,
          favoriteOffers: [],
          isFavoritesLoading: false,
          isFavoritesError: false,
        },
      },
    });

    render(
      <Provider store={store}>
        <MemoryRouter>
          <MainOffers />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('1 places to stay in Paris')).toBeInTheDocument();
    expect(screen.getByText('Paris apartment')).toBeInTheDocument();
    expect(screen.getByTestId('map')).toBeInTheDocument();
  });

  it('sorts offers by the selected option', async () => {
    const user = userEvent.setup();
    const store = configureStore({
      reducer,
      preloadedState: {
        offers: {
          offers: [
            makeOffer({ id: '1', title: 'Mid', price: 200, rating: 3 }),
            makeOffer({ id: '2', title: 'Expensive', price: 300, rating: 1 }),
            makeOffer({ id: '3', title: 'Cheap', price: 50, rating: 5 }),
          ],
          isOffersLoading: false,
          isOffersError: false,
          favoriteOffers: [],
          isFavoritesLoading: false,
          isFavoritesError: false,
        },
      },
    });

    render(
      <Provider store={store}>
        <MemoryRouter>
          <MainOffers />
        </MemoryRouter>
      </Provider>
    );

    const cardTitles = () => screen.getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent)
      .filter((title) => title !== 'Places');

    expect(cardTitles()).toEqual(['Mid', 'Expensive', 'Cheap']);

    await user.click(document.querySelector('.places__sorting-type') as HTMLElement);
    await user.click(screen.getByText('Price: low to high'));

    expect(cardTitles()).toEqual(['Cheap', 'Mid', 'Expensive']);

    await user.click(document.querySelector('.places__sorting-type') as HTMLElement);
    await user.click(screen.getByText('Price: high to low'));

    expect(cardTitles()).toEqual(['Expensive', 'Mid', 'Cheap']);

    await user.click(document.querySelector('.places__sorting-type') as HTMLElement);
    await user.click(screen.getByText('Top rated first'));

    expect(cardTitles()).toEqual(['Cheap', 'Mid', 'Expensive']);
  });
});
