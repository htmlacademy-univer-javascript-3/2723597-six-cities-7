import { createSelector } from '@reduxjs/toolkit';
import type { State } from './reducer';

const NEARBY_OFFERS_COUNT = 3;
const REVIEWS_MAX_COUNT = 10;

const selectOffers = (state: State) => state.offers.offers;
const selectCity = (state: State) => state.city;

export const getCity = selectCity;
export const getOffersLoading = (state: State) => state.offers.isOffersLoading;
export const getOffersError = (state: State) => state.offers.isOffersError;
export const getAuthorizationStatus = (state: State) => state.user.authorizationStatus;
export const getUser = (state: State) => state.user.user;

export const getOffersByCity = createSelector(
  [selectOffers, selectCity],
  (offers, city) => offers.filter((offer) => offer.city.name === city.name),
);

export const getFavoriteOffers = (state: State) => state.offers.favoriteOffers ?? [];
export const getFavoritesLoading = (state: State) => state.offers.isFavoritesLoading ?? false;
export const getFavoritesError = (state: State) => state.offers.isFavoritesError ?? false;

export const getFavoriteCount = createSelector(
  [getFavoriteOffers],
  (favoriteOffers) => favoriteOffers.length,
);

export const getOffer = (state: State) => state.offer.offer;
export const getOfferLoading = (state: State) => state.offer.isOfferLoading;
export const getOfferNotFound = (state: State) => state.offer.isOfferNotFound;
export const getOfferError = (state: State) => state.offer.isOfferError;

export const getNearbyOffers = createSelector(
  [(state: State) => state.offer.nearbyOffers],
  (nearbyOffers) => nearbyOffers.slice(0, NEARBY_OFFERS_COUNT),
);

const selectReviews = (state: State) => state.offer.reviews;

export const getReviewsCount = createSelector(
  [selectReviews],
  (reviews) => reviews.length,
);

export const getReviews = createSelector(
  [selectReviews],
  (reviews) => [...reviews]
    .sort((reviewA, reviewB) => new Date(reviewB.date).getTime() - new Date(reviewA.date).getTime())
    .slice(0, REVIEWS_MAX_COUNT),
);
