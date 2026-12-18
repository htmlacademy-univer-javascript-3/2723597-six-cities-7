import { AuthorizationStatus } from '../constants';
import type { Action } from './action';
import { reducer } from './reducer';

describe('reducer', () => {
  it('combines the domain reducers into the initial state', () => {
    const state = reducer(undefined, { type: 'UNKNOWN' } as unknown as Action);

    expect(state.city.name).toBe('Paris');
    expect(state.offers).toEqual({
      offers: [],
      isOffersLoading: false,
      isOffersError: false,
      favoriteOffers: [],
      isFavoritesLoading: false,
      isFavoritesError: false,
    });
    expect(state.offer).toEqual({
      offer: null,
      nearbyOffers: [],
      reviews: [],
      isOfferLoading: false,
      isOfferNotFound: false,
      isOfferError: false,
    });
    expect(state.user).toEqual({
      authorizationStatus: AuthorizationStatus.Unknown,
      user: null,
    });
  });
});
