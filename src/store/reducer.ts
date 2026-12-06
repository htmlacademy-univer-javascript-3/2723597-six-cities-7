import { AuthorizationStatus, CITIES } from '../constants';
import type { IAuthData } from '../components/types/auth';
import type { City, Offer } from '../types/offer';
import { ActionType, type Action } from './action';

type State = {
  city: City;
  offers: Offer[];
  isOffersLoading: boolean;
  isOffersError: boolean;
  authorizationStatus: AuthorizationStatus;
  user: IAuthData | null;
};

const initialState: State = {
  city: CITIES[0],
  offers: [],
  isOffersLoading: false,
  isOffersError: false,
  authorizationStatus: AuthorizationStatus.Unknown,
  user: null,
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
    case ActionType.RequireAuthorization:
      return {
        ...state,
        authorizationStatus: action.payload.authorizationStatus,
        user: action.payload.authorizationStatus === AuthorizationStatus.Auth ? action.payload.user : null,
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
