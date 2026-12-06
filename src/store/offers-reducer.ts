import type { Offer } from '../types/offer';
import { ActionType, type Action } from './action';

type OffersState = {
  offers: Offer[];
  isOffersLoading: boolean;
  isOffersError: boolean;
};

const initialState: OffersState = {
  offers: [],
  isOffersLoading: false,
  isOffersError: false,
};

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
    default:
      return state;
  }
};

export { offersReducer };
