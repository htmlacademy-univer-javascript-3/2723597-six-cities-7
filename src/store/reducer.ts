import { CITIES } from '../constants';
import type { City, Offer } from '../types/offer';
import { ActionType, type Action } from './action';

type State = {
  city: City;
  offers: Offer[];
};

const initialState: State = {
  city: CITIES[0],
  offers: [],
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
