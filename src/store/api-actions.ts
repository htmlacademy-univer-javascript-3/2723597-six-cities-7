import type { AxiosInstance } from 'axios';
import type { ThunkAction } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../constants';
import type { AuthData, IAuthData } from '../components/types/auth';
import type { Offer } from '../types/offer';
import { dropToken, saveToken } from '../services/token';
import type { Action } from './action';
import { fillOffers, requireAuthorization, setOffersError, setOffersLoading } from './action';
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

export const logout = (): AppThunk => async (dispatch, _getState, api) => {
  try {
    await api.delete('/login');
  } finally {
    dropToken();
    dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
  }
};
