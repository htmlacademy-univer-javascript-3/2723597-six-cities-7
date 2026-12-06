import type { City, Offer } from '../types/offer';

export const ActionType = {
  ChangeCity: 'city/change',
  FillOffers: 'offers/fill',
} as const;

export type ChangeCityAction = {
  type: typeof ActionType.ChangeCity;
  payload: City;
};

export type FillOffersAction = {
  type: typeof ActionType.FillOffers;
  payload: Offer[];
};

export type Action = ChangeCityAction | FillOffersAction;

export const changeCity = (city: City): ChangeCityAction => ({
  type: ActionType.ChangeCity,
  payload: city,
});

export const fillOffers = (offers: Offer[]): FillOffersAction => ({
  type: ActionType.FillOffers,
  payload: offers,
});
