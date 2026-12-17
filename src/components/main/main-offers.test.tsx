import { render, screen } from '@testing-library/react';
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

  it('renders offers for the selected city', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        offers: {
          offers: [makeOffer({ title: 'Paris apartment' })],
          isOffersLoading: false,
          isOffersError: false,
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
});
