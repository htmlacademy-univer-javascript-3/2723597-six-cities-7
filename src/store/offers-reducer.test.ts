import { CITIES } from '../constants';
import { makeOffer } from '../mocks/offer';
import { changeCity, fillFavorites, fillOffers, setOffersError, setOffersLoading, updateOffer } from './action';
import { offersReducer } from './offers-reducer';

describe('offersReducer', () => {
  it('returns an empty list as the initial state', () => {
    expect(offersReducer(undefined, changeCity(CITIES[0]))).toEqual({
      offers: [],
      isOffersLoading: false,
      isOffersError: false,
      favoriteOffers: [],
      isFavoritesLoading: false,
      isFavoritesError: false,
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

  it('adds and removes a favorite offer', () => {
    const offer = makeOffer({ id: '1', isFavorite: false });
    const listed = offersReducer(undefined, fillOffers([offer]));
    const favorite = { ...offer, isFavorite: true };
    const added = offersReducer(listed, updateOffer(favorite));

    expect(added.offers[0].isFavorite).toBe(true);
    expect(added.favoriteOffers).toEqual([favorite]);

    const removed = offersReducer(added, updateOffer(offer));

    expect(removed.offers[0].isFavorite).toBe(false);
    expect(removed.favoriteOffers).toEqual([]);
  });

  it('replaces the favorite list', () => {
    const offer = makeOffer({ isFavorite: true });

    expect(offersReducer(undefined, fillFavorites([offer])).favoriteOffers).toEqual([offer]);
  });

  it('ignores actions from other domains', () => {
    const state = offersReducer(undefined, changeCity(CITIES[0]));

    expect(offersReducer(state, changeCity(CITIES[1]))).toBe(state);
  });
});
