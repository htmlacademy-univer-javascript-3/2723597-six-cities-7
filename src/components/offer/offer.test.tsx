import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { makeOffer } from '../../mocks/offer';
import { reducer } from '../../store/reducer';
import OfferPage from './offer';

vi.mock('../map/map', () => ({
  default: () => <div data-testid="map" />,
}));

const renderOffer = (path: string, offers: ReturnType<typeof makeOffer>[] = [], flags?: {
  isOffersLoading?: boolean;
  isOffersError?: boolean;
}) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      offers: {
        offers,
        isOffersLoading: flags?.isOffersLoading ?? false,
        isOffersError: flags?.isOffersError ?? false,
      },
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/offer/:id" element={<OfferPage />} />
          <Route path="/" element={<h1>Main page</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('OfferPage', () => {
  it('renders a spinner while offers are loading', () => {
    renderOffer('/offer/1', [], { isOffersLoading: true });

    expect(screen.getByRole('status', { name: 'Loading offers' })).toBeInTheDocument();
  });

  it('renders an error when the server is unavailable', () => {
    renderOffer('/offer/1', [], { isOffersError: true });

    expect(screen.getByText('Failed to load offers. The server is unavailable.')).toBeInTheDocument();
  });

  it('opens the main page when the offer is missing', async () => {
    const user = userEvent.setup();
    renderOffer('/offer/missing');

    expect(screen.getByRole('heading', { name: 'Offer not found' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Go to main page' }));

    expect(screen.getByRole('heading', { name: 'Main page' })).toBeInTheDocument();
  });

  it('renders the offer, reviews and nearby places', () => {
    renderOffer('/offer/1', [
      makeOffer({ id: '1', title: 'Beautiful apartment', description: 'A quiet place' }),
      makeOffer({ id: '2', title: 'Nearby loft' }),
    ]);

    expect(screen.getByRole('heading', { name: 'Beautiful apartment' })).toBeInTheDocument();
    expect(screen.getByText('A quiet place')).toBeInTheDocument();
    expect(screen.getByText('Heating')).toBeInTheDocument();
    expect(screen.getByText('2 Bedrooms')).toBeInTheDocument();
    expect(screen.getByText('Nearby loft')).toBeInTheDocument();
    expect(screen.getByText(/Reviews/)).toBeInTheDocument();
    expect(screen.getByTestId('map')).toBeInTheDocument();
  });
});
