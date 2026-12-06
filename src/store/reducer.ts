import { CITIES } from '../constants';
import type { City, Offer } from '../types/offer';
import { ActionType, type Action } from './action';

type State = {
  city: City;
  offers: Offer[];
  isOffersLoading: boolean;
  isOffersError: boolean;
};

const initialState: State = {
  city: CITIES[0],
  offers: [],
  isOffersLoading: false,
  isOffersError: false,
};

const reducer = (state: State = initialState, action: Action): State => {
  switch (action.type) {
    case ActionType.ChangeCity:
      return {
        ...state,
        city: action.payload,
      };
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
    default:
      return state;
  }
};

const getOffersByCity = (state: State): Offer[] => (
  state.offers.filter((offer) => offer.city.name === state.city.name)
);

export { reducer, getOffersByCity };
export type { State };
