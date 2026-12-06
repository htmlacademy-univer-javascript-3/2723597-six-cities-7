import { configureStore } from '@reduxjs/toolkit';
import type { AxiosError } from 'axios';
import { StatusCodes } from 'http-status-codes';
import { AuthorizationStatus } from '../constants';
import { createAPI } from '../services/api';
import { dropToken } from '../services/token';
import { requireAuthorization } from './action';
import { reducer } from './reducer';

export const api = createAPI();

export const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    thunk: {
      extraArgument: api,
    },
  }),
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === StatusCodes.UNAUTHORIZED) {
      dropToken();
      store.dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
    }

    return Promise.reject(error);
  },
);

export type AppDispatch = typeof store.dispatch;
