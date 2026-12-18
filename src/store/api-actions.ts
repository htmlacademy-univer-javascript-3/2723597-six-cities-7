import axios, { type AxiosInstance } from 'axios';
import type { ThunkAction } from '@reduxjs/toolkit';
import { StatusCodes } from 'http-status-codes';
import { AuthorizationStatus } from '../constants';
import type { AuthData, IAuthData } from '../components/types/auth';
import type { Offer } from '../types/offer';
import type { CommentData, Review } from '../types/review';
import { dropToken, saveToken } from '../services/token';
import type { Action } from './action';
import { fillOffers, offerFailed, offerLoaded, offerNotFound, offerRequest, requireAuthorization, reviewsLoaded, setOffersError, setOffersLoading } from './action';
import type { State } from './reducer';

type AppThunk = ThunkAction<Promise<void>, State, AxiosInstance, Action>;

export const fetchOffers = (): AppThunk => async (dispatch, _getState, api) => {
  dispatch(setOffersLoading(true));

  try {
    const { data } = await api.get<Offer[]>('/offers');
    dispatch(fillOffers(data));
  } catch {
    dispatch(setOffersError(true));
  } finally {
    dispatch(setOffersLoading(false));
  }
};

export const checkAuth = (): AppThunk => async (dispatch, _getState, api) => {
  try {
    const { data } = await api.get<IAuthData>('/login');
    saveToken(data.token);
    dispatch(requireAuthorization(AuthorizationStatus.Auth, data));
  } catch {
    dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
  }
};

export const login = ({ email, password }: AuthData): AppThunk => async (dispatch, _getState, api) => {
  const { data } = await api.post<IAuthData>('/login', { email, password });
  saveToken(data.token);
  dispatch(requireAuthorization(AuthorizationStatus.Auth, data));
};

export const fetchOffer = (offerId: string): AppThunk => async (dispatch, _getState, api) => {
  dispatch(offerRequest());

  try {
    const { data: offer } = await api.get<Offer>(`/offers/${offerId}`);
    let nearbyOffers: Offer[] = [];
    let reviews: Review[] = [];

    try {
      const [nearbyResult, reviewsResult] = await Promise.all([
        api.get<Offer[]>(`/offers/${offerId}/nearby`),
        api.get<Review[]>(`/comments/${offerId}`),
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
  const { data } = await api.post<Review>(`/comments/${offerId}`, review);
  dispatch(reviewsLoaded([data, ...getState().offer.reviews]));
};

export const logout = (): AppThunk => async (dispatch, _getState, api) => {
  try {
    await api.delete('/login');
  } finally {
    dropToken();
    dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
  }
};
