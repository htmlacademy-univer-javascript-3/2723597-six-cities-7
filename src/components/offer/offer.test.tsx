import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthorizationStatus } from '../../constants';
import { makeOffer } from '../../mocks/offer';
import { reviews } from '../../mocks/reviews';
import { reducer } from '../../store/reducer';
import type { Offer } from '../../types/offer';
import type { Review } from '../../types/review';
import OfferPage from './offer';

vi.mock('../map/map', () => ({
  default: ({ offers, activeOfferId }: { offers: { id: string }[]; activeOfferId?: string | null }) => (
    <div data-testid="map" data-offer-ids={offers.map((item) => item.id).join(',')} data-active-offer-id={activeOfferId ?? ''} />
  ),
}));

vi.mock('../../store/api-actions', () => ({
  fetchOffer: () => ({ type: 'offer/fetch' }),
}));

type OfferState = {
  offer: Offer | null;
  nearbyOffers: Offer[];
  reviews: Review[];
  isOfferLoading: boolean;
  isOfferNotFound: boolean;
  isOfferError: boolean;
  authorizationStatus?: AuthorizationStatus;
};

const renderOffer = (path: string, offerState?: Partial<OfferState>) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      offer: {
        offer: offerState?.offer ?? null,
        nearbyOffers: offerState?.nearbyOffers ?? [],
        reviews: offerState?.reviews ?? [],
        isOfferLoading: offerState?.isOfferLoading ?? false,
        isOfferNotFound: offerState?.isOfferNotFound ?? false,
        isOfferError: offerState?.isOfferError ?? false,
      },
      user: {
        authorizationStatus: offerState?.authorizationStatus ?? AuthorizationStatus.Unknown,
        user: offerState?.authorizationStatus === AuthorizationStatus.Auth ? {
          name: 'Oliver',
          avatarUrl: 'img/avatar.svg',
          isPro: false,
          email: 'oliver@mail.com',
          token: 'secret-token',
        } : null,
      },
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/offer/:id" element={<OfferPage />} />
          <Route path="/" element={<h1>Main page</h1>} />
          <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('OfferPage', () => {
  it('renders a spinner while offers are loading', () => {
    renderOffer('/offer/1', { isOfferLoading: true });

    expect(screen.getByRole('status', { name: 'Loading offers' })).toBeInTheDocument();
  });

  it('renders an error when the server is unavailable', () => {
    renderOffer('/offer/1', { isOfferError: true });

    expect(screen.getByText('Failed to load offers. The server is unavailable.')).toBeInTheDocument();
  });

  it('redirects to the not found page when the offer does not exist', () => {
    renderOffer('/offer/missing', { isOfferNotFound: true });

    expect(screen.getByRole('heading', { name: '404 Not Found' })).toBeInTheDocument();
  });

  it('renders the offer, reviews and nearby places', () => {
    renderOffer('/offer/1', {
      offer: makeOffer({ id: '1', title: 'Beautiful apartment', description: 'A quiet place' }),
      nearbyOffers: [makeOffer({ id: '2', title: 'Nearby loft' })],
      reviews: [reviews[0]],
    });

    expect(screen.getByRole('heading', { name: 'Beautiful apartment' })).toBeInTheDocument();
    expect(screen.getByText('A quiet place')).toBeInTheDocument();
    expect(screen.getByText('Heating')).toBeInTheDocument();
    expect(screen.getByText('2 Bedrooms')).toBeInTheDocument();
    expect(screen.getByText('Nearby loft')).toBeInTheDocument();
    expect(screen.getByText(reviews[0].comment)).toBeInTheDocument();
    expect(screen.queryByText('Your review')).not.toBeInTheDocument();
    expect(screen.getByTestId('map')).toHaveAttribute('data-offer-ids', '2,1');
    expect(screen.getByTestId('map')).toHaveAttribute('data-active-offer-id', '1');
  });

  it('shows one bedroom, one adult and at most six photos', () => {
    renderOffer('/offer/1', {
      offer: makeOffer({
        id: '1',
        bedrooms: 1,
        maxAdults: 1,
        images: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg'],
      }),
    });

    expect(screen.getByText('1 Bedroom')).toBeInTheDocument();
    expect(screen.getByText('Max 1 adult')).toBeInTheDocument();
    expect(screen.getAllByAltText('Beautiful apartment')).toHaveLength(6);
  });

  it('shows the total review count and at most ten reviews', () => {
    const offerReviews = Array.from({ length: 12 }, (_, index) => ({
      ...reviews[0],
      id: String(index + 1),
      date: `2019-04-${String(index + 1).padStart(2, '0')}`,
      comment: `Review number ${index + 1} with enough text to stay unique.`,
    }));

    renderOffer('/offer/1', {
      offer: makeOffer({ id: '1' }),
      reviews: offerReviews,
    });

    expect(screen.getByRole('heading', { name: 'Reviews · 12' })).toBeInTheDocument();
    expect(screen.getAllByText(/Review number/)).toHaveLength(10);
    expect(screen.getByText('Review number 12 with enough text to stay unique.')).toBeInTheDocument();
    expect(screen.queryByText('Review number 1 with enough text to stay unique.')).not.toBeInTheDocument();
  });

  it('shows the review form for an authorized user', () => {
    renderOffer('/offer/1', {
      offer: makeOffer({ id: '1' }),
      authorizationStatus: AuthorizationStatus.Auth,
    });

    expect(screen.getByText('Your review')).toBeInTheDocument();
  });
});
