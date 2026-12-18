import type { Offer } from '../types/offer';
import type { Review } from '../types/review';
import { ActionType, type Action } from './action';

type OfferState = {
  offer: Offer | null;
  nearbyOffers: Offer[];
  reviews: Review[];
  isOfferLoading: boolean;
  isOfferNotFound: boolean;
  isOfferError: boolean;
};

const initialState: OfferState = {
  offer: null,
  nearbyOffers: [],
  reviews: [],
  isOfferLoading: false,
  isOfferNotFound: false,
  isOfferError: false,
};

const offerReducer = (state: OfferState = initialState, action: Action): OfferState => {
  switch (action.type) {
    case ActionType.OfferRequest:
      return {
        ...initialState,
        isOfferLoading: true,
      };
    case ActionType.OfferLoaded:
      return {
        offer: action.payload.offer,
        nearbyOffers: action.payload.nearbyOffers,
        reviews: action.payload.reviews,
        isOfferLoading: false,
        isOfferNotFound: false,
        isOfferError: false,
      };
    case ActionType.OfferNotFound:
      return {
        ...initialState,
        isOfferNotFound: true,
      };
    case ActionType.OfferFailed:
      return {
        ...initialState,
        isOfferError: true,
      };
    case ActionType.ReviewsLoaded:
      return {
        ...state,
        reviews: action.payload,
      };
    case ActionType.UpdateOffer:
      return {
        ...state,
        offer: state.offer?.id === action.payload.id ? { ...state.offer, ...action.payload } : state.offer,
        nearbyOffers: state.nearbyOffers.map((offer) => offer.id === action.payload.id ? { ...offer, ...action.payload } : offer),
      };
    default:
      return state;
  }
};

export { offerReducer };
