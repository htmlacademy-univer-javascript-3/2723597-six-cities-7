import { createSelector } from '@reduxjs/toolkit';
import type { State } from './reducer';

const selectOffers = (state: State) => state.offers.offers;
const selectCity = (state: State) => state.city;

export const getOffers = selectOffers;
export const getCity = selectCity;
export const getOffersLoading = (state: State) => state.offers.isOffersLoading;
export const getOffersError = (state: State) => state.offers.isOffersError;
export const getAuthorizationStatus = (state: State) => state.user.authorizationStatus;
export const getUser = (state: State) => state.user.user;

export const getOffersByCity = createSelector(
  [selectOffers, selectCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city.name),
);

export const getFavoriteOffers = createSelector(
  [selectOffers],
  (offers) => offers.filter((offer) => offer.isFavorite),
);

export const getFavoriteCount = createSelector(
  [getFavoriteOffers],
  (favoriteOffers) => favoriteOffers.length,
);
