import { CITIES } from '../constants';
import { makeOffer } from '../mocks/offer';
import { changeCity, fillOffers, setOffersError, setOffersLoading } from './action';
import { offersReducer } from './offers-reducer';

describe('offersReducer', () => {
  it('returns an empty list as the initial state', () => {
    expect(offersReducer(undefined, changeCity(CITIES[0]))).toEqual({
      offers: [],
      isOffersLoading: false,
      isOffersError: false,
    });
  });

  it('fills offers and clears the error', () => {
    const offer = makeOffer();
    const state = offersReducer(undefined, setOffersError(true));
    const nextState = offersReducer(state, fillOffers([offer]));

    expect(nextState.offers).toEqual([offer]);
    expect(nextState.isOffersError).toBe(false);
  });

  it('sets the loading flag', () => {
    expect(offersReducer(undefined, setOffersLoading(true)).isOffersLoading).toBe(true);
  });

  it('sets the error flag', () => {
    expect(offersReducer(undefined, setOffersError(true)).isOffersError).toBe(true);
  });

  it('ignores actions from other domains', () => {
    const state = offersReducer(undefined, changeCity(CITIES[0]));

    expect(offersReducer(state, changeCity(CITIES[1]))).toBe(state);
  });
});
