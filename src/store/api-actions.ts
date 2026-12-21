import axios, { type AxiosInstance } from 'axios';
import type { ThunkAction } from '@reduxjs/toolkit';
import { StatusCodes } from 'http-status-codes';
import { ApiRoute, AuthorizationStatus, FavoriteStatus } from '../constants';
import type { AuthData, IAuthData } from '../components/types';
import type { CommentData, Offer, Review } from '../types';
import { dropToken, saveToken } from '../services';
import type { Action } from './action';
import { fillFavorites, fillOffers, offerFailed, offerLoaded, offerNotFound, offerRequest, requireAuthorization, reviewsLoaded, setFavoritesError, setFavoritesLoading, setOffersError, setOffersLoading, updateOffer } from './action';
import type { State } from './reducer';

type AppThunk = ThunkAction<Promise<void>, State, AxiosInstance, Action>;

export const fetchOffers = (): AppThunk => async (dispatch, _getState, api) => {
  dispatch(setOffersLoading(true));

  try {
    const { data } = await api.get<Offer[]>(ApiRoute.Offers);
    dispatch(fillOffers(data));
  } catch {
    dispatch(setOffersError(true));
  } finally {
    dispatch(setOffersLoading(false));
  }
};

export const fetchFavorites = (): AppThunk => async (dispatch, _getState, api) => {
  dispatch(setFavoritesLoading(true));

  try {
    const { data } = await api.get<Offer[]>(ApiRoute.Favorite);
    dispatch(fillFavorites(data));
  } catch {
    dispatch(setFavoritesError(true));
  } finally {
    dispatch(setFavoritesLoading(false));
  }
};

export const changeFavoriteStatus = (offerId: string, isFavorite: boolean): AppThunk => async (dispatch, _getState, api) => {
  const status = isFavorite ? FavoriteStatus.Added : FavoriteStatus.Removed;
  const { data } = await api.post<Offer>(`${ApiRoute.Favorite}/${offerId}/${status}`);
  dispatch(updateOffer(data));
};

export const checkAuth = (): AppThunk => async (dispatch, _getState, api) => {
  try {
    const { data } = await api.get<IAuthData>(ApiRoute.Login);
    saveToken(data.token);
    dispatch(requireAuthorization(AuthorizationStatus.Auth, data));
    await dispatch(fetchFavorites());
  } catch {
    dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
  }
};

export const login = ({ email, password }: AuthData): AppThunk => async (dispatch, _getState, api) => {
  const { data } = await api.post<IAuthData>(ApiRoute.Login, { email, password });
  saveToken(data.token);
  dispatch(requireAuthorization(AuthorizationStatus.Auth, data));
  await dispatch(fetchFavorites());
};

export const fetchOffer = (offerId: string): AppThunk => async (dispatch, _getState, api) => {
  dispatch(offerRequest());

  try {
    const { data: offer } = await api.get<Offer>(`${ApiRoute.Offers}/${offerId}`);
    let nearbyOffers: Offer[] = [];
    let reviews: Review[] = [];

    try {
      const [nearbyResult, reviewsResult] = await Promise.all([
        api.get<Offer[]>(`${ApiRoute.Offers}/${offerId}/nearby`),
        api.get<Review[]>(`${ApiRoute.Comments}/${offerId}`),
      ]);
      nearbyOffers = nearbyResult.data;
      reviews = reviewsResult.data;
    } catch {
      nearbyOffers = [];
      reviews = [];
    }

    dispatch(offerLoaded({ offer, nearbyOffers, reviews }));
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === StatusCodes.NOT_FOUND) {
      dispatch(offerNotFound());

      return;
    }

    dispatch(offerFailed());
  }
};

export const postReview = (offerId: string, review: CommentData): AppThunk => async (dispatch, getState, api) => {
  const { data } = await api.post<Review>(`${ApiRoute.Comments}/${offerId}`, review);
  dispatch(reviewsLoaded([data, ...getState().offer.reviews]));
};

export const logout = (): AppThunk => async (dispatch, _getState, api) => {
  try {
    await api.delete(ApiRoute.Logout);
  } finally {
    dropToken();
    dispatch(fillFavorites([]));
    dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
  }
};
