import { CITIES } from '../constants';
import { makeOffer } from '../mocks/offer';
import { reviews } from '../mocks/reviews';
import { changeCity, offerFailed, offerLoaded, offerNotFound, offerRequest, reviewsLoaded } from './action';
import { offerReducer } from './offer-reducer';

const emptyState = {
  offer: null,
  nearbyOffers: [],
  reviews: [],
  isOfferLoading: false,
  isOfferNotFound: false,
  isOfferError: false,
};

describe('offerReducer', () => {
  it('returns an empty offer as the initial state', () => {
    expect(offerReducer(undefined, changeCity(CITIES[0]))).toEqual(emptyState);
  });

  it('starts loading and clears the previous offer', () => {
    const state = offerReducer(undefined, offerLoaded({
      offer: makeOffer(),
      nearbyOffers: [],
      reviews: [],
    }));

    expect(offerReducer(state, offerRequest())).toEqual({
      ...emptyState,
      isOfferLoading: true,
    });
  });

  it('saves the offer, nearby offers and reviews', () => {
    const offer = makeOffer();
    const nearby = makeOffer({ id: '2' });

    expect(offerReducer(undefined, offerLoaded({
      offer,
      nearbyOffers: [nearby],
      reviews,
    }))).toEqual({
      ...emptyState,
      offer,
      nearbyOffers: [nearby],
      reviews,
    });
  });

  it('marks a missing offer', () => {
    expect(offerReducer(undefined, offerNotFound()).isOfferNotFound).toBe(true);
  });

  it('marks a failed request', () => {
    expect(offerReducer(undefined, offerFailed()).isOfferError).toBe(true);
  });

  it('replaces reviews after a new comment', () => {
    const state = offerReducer(undefined, offerLoaded({
      offer: makeOffer(),
      nearbyOffers: [],
      reviews: [],
    }));

    expect(offerReducer(state, reviewsLoaded(reviews)).reviews).toEqual(reviews);
  });
});
