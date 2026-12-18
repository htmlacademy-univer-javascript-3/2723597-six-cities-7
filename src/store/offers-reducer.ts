import type { Offer } from '../types/offer';
import { ActionType, type Action } from './action';

type OffersState = {
  offers: Offer[];
  isOffersLoading: boolean;
  isOffersError: boolean;
  favoriteOffers: Offer[];
  isFavoritesLoading: boolean;
  isFavoritesError: boolean;
};

const initialState: OffersState = {
  offers: [],
  isOffersLoading: false,
  isOffersError: false,
  favoriteOffers: [],
  isFavoritesLoading: false,
  isFavoritesError: false,
};

const replaceOffer = (offers: Offer[], updatedOffer: Offer): Offer[] => (
  offers.map((offer) => offer.id === updatedOffer.id ? { ...offer, ...updatedOffer } : offer)
);

const offersReducer = (state: OffersState = initialState, action: Action): OffersState => {
  switch (action.type) {
    case ActionType.FillOffers:
      return {
        ...state,
        offers: action.payload,
        isOffersError: false,
      };
    case ActionType.SetOffersLoading:
      return {
        ...state,
        isOffersLoading: action.payload,
      };
    case ActionType.SetOffersError:
      return {
        ...state,
        isOffersError: action.payload,
      };
    case ActionType.FillFavorites:
      return {
        ...state,
        favoriteOffers: action.payload,
        isFavoritesError: false,
      };
    case ActionType.SetFavoritesLoading:
      return {
        ...state,
        isFavoritesLoading: action.payload,
      };
    case ActionType.SetFavoritesError:
      return {
        ...state,
        isFavoritesError: action.payload,
      };
    case ActionType.UpdateOffer:
      return {
        ...state,
        offers: replaceOffer(state.offers, action.payload),
        favoriteOffers: action.payload.isFavorite
          ? [action.payload, ...state.favoriteOffers.filter((offer) => offer.id !== action.payload.id)]
          : state.favoriteOffers.filter((offer) => offer.id !== action.payload.id),
      };
    default:
      return state;
  }
};

export { offersReducer };
