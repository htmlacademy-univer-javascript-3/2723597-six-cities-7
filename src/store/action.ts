import type { AuthorizationStatus } from '../constants';
import type { IAuthData } from '../components/types/auth';
import type { City, Offer } from '../types/offer';

export const ActionType = {
  ChangeCity: 'city/change',
  FillOffers: 'offers/fill',
  SetOffersLoading: 'offers/setLoading',
  SetOffersError: 'offers/setError',
  RequireAuthorization: 'user/requireAuthorization',
} as const;

export type ChangeCityAction = {
  type: typeof ActionType.ChangeCity;
  payload: City;
};

export type FillOffersAction = {
  type: typeof ActionType.FillOffers;
  payload: Offer[];
};

export type SetOffersLoadingAction = {
  type: typeof ActionType.SetOffersLoading;
  payload: boolean;
};

export type SetOffersErrorAction = {
  type: typeof ActionType.SetOffersError;
  payload: boolean;
};

export type RequireAuthorizationPayload = {
  authorizationStatus: AuthorizationStatus;
  user: IAuthData | null;
};

export type RequireAuthorizationAction = {
  type: typeof ActionType.RequireAuthorization;
  payload: RequireAuthorizationPayload;
};

export type Action = ChangeCityAction | FillOffersAction | SetOffersLoadingAction | SetOffersErrorAction | RequireAuthorizationAction;

export const changeCity = (city: City): ChangeCityAction => ({
  type: ActionType.ChangeCity,
  payload: city,
});

export const fillOffers = (offers: Offer[]): FillOffersAction => ({
  type: ActionType.FillOffers,
  payload: offers,
});

export const setOffersLoading = (isOffersLoading: boolean): SetOffersLoadingAction => ({
  type: ActionType.SetOffersLoading,
  payload: isOffersLoading,
});

export const setOffersError = (isOffersError: boolean): SetOffersErrorAction => ({
  type: ActionType.SetOffersError,
  payload: isOffersError,
});

export const requireAuthorization = (
  authorizationStatus: AuthorizationStatus,
  user: IAuthData | null = null,
): RequireAuthorizationAction => ({
  type: ActionType.RequireAuthorization,
  payload: {
    authorizationStatus,
    user,
  },
});
