import axios from 'axios';
import type { AxiosInstance } from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { configureMockStore } from '@jedmao/redux-mock-store';
import type { ThunkDispatch } from '@reduxjs/toolkit';
import thunk from 'redux-thunk';
import { makeOffer } from '../mocks/offer';
import { fillOffers, setOffersError, setOffersLoading, type Action } from './action';
import { fetchOffers } from './api-actions';
import type { State } from './reducer';

type AppThunkDispatch = ThunkDispatch<State, AxiosInstance, Action>;

describe('fetchOffers', () => {
  const api = axios.create();
  const mockAPI = new MockAdapter(api);
  const middlewares = [thunk.withExtraArgument(api)];
  const mockStore = configureMockStore<State, Action, AppThunkDispatch>(middlewares);

  beforeEach(() => {
    mockAPI.reset();
  });

  it('loads offers from the server', async () => {
    const offer = makeOffer();
    mockAPI.onGet('/offers').reply(200, [offer]);
    const store = mockStore();

    await store.dispatch(fetchOffers());

    expect(store.getActions()).toEqual([
      setOffersLoading(true),
      fillOffers([offer]),
      setOffersLoading(false),
    ]);
  });

  it('sets the error when the server is unavailable', async () => {
    mockAPI.onGet('/offers').reply(500);
    const store = mockStore();

    await store.dispatch(fetchOffers());

    expect(store.getActions()).toEqual([
      setOffersLoading(true),
      setOffersError(true),
      setOffersLoading(false),
    ]);
  });
});
