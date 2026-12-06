import type { AxiosInstance } from 'axios';
import type { ThunkAction } from '@reduxjs/toolkit';
import type { Offer } from '../types/offer';
import type { Action } from './action';
import { fillOffers, setOffersError, setOffersLoading } from './action';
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
