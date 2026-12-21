import axios from 'axios';
import type { AxiosInstance } from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { configureMockStore } from '@jedmao/redux-mock-store';
import type { ThunkDispatch } from '@reduxjs/toolkit';
import thunk from 'redux-thunk';
import { makeOffer, reviews } from '../mocks';
import { AuthorizationStatus } from '../constants';
import { fillFavorites, fillOffers, offerFailed, offerLoaded, offerNotFound, offerRequest, requireAuthorization, reviewsLoaded, setFavoritesError, setFavoritesLoading, setOffersError, setOffersLoading, updateOffer, type Action } from './action';
import { changeFavoriteStatus, checkAuth, fetchFavorites, fetchOffer, fetchOffers, login, logout, postReview } from './api-actions';
import type { State } from './reducer';
import type { IAuthData } from '../components/types/auth';

const authUser: IAuthData = {
  name: 'Oliver',
  avatarUrl: 'img/avatar.svg',
  isPro: false,
  email: 'oliver@mail.com',
  token: 'secret-token',
};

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

describe('fetchOffer', () => {
  const api = axios.create();
  const mockAPI = new MockAdapter(api);
  const middlewares = [thunk.withExtraArgument(api)];
  const mockStore = configureMockStore<State, Action, AppThunkDispatch>(middlewares);

  beforeEach(() => {
    mockAPI.reset();
  });

  it('loads one offer, nearby offers and reviews', async () => {
    const offer = makeOffer({ id: '1' });
    const nearby = makeOffer({ id: '2' });
    mockAPI.onGet('/offers/1').reply(200, offer);
    mockAPI.onGet('/offers/1/nearby').reply(200, [nearby]);
    mockAPI.onGet('/comments/1').reply(200, reviews);
    const store = mockStore();

    await store.dispatch(fetchOffer('1'));

    expect(store.getActions()).toEqual([
      offerRequest(),
      offerLoaded({ offer, nearbyOffers: [nearby], reviews }),
    ]);
  });

  it('marks the offer as missing', async () => {
    mockAPI.onGet('/offers/missing').reply(404);
    const store = mockStore();

    await store.dispatch(fetchOffer('missing'));

    expect(store.getActions()).toEqual([
      offerRequest(),
      offerNotFound(),
    ]);
  });

  it('marks the request as failed when the server is unavailable', async () => {
    mockAPI.onGet('/offers/1').reply(500);
    const store = mockStore();

    await store.dispatch(fetchOffer('1'));

    expect(store.getActions()).toEqual([
      offerRequest(),
      offerFailed(),
    ]);
  });
});

describe('postReview', () => {
  const api = axios.create();
  const mockAPI = new MockAdapter(api);
  const middlewares = [thunk.withExtraArgument(api)];
  const mockStore = configureMockStore<State, Action, AppThunkDispatch>(middlewares);

  beforeEach(() => {
    mockAPI.reset();
  });

  it('adds the created review to the list', async () => {
    mockAPI.onPost('/comments/1').reply(201, reviews[0]);
    const store = mockStore({
      offer: {
        offer: null,
        nearbyOffers: [],
        reviews: [reviews[1]],
        isOfferLoading: false,
        isOfferNotFound: false,
        isOfferError: false,
      },
    });

    await store.dispatch(postReview('1', { comment: reviews[0].comment, rating: 4 }));

    expect(store.getActions()).toEqual([
      reviewsLoaded([reviews[0], reviews[1]]),
    ]);
  });
});

describe('fetchFavorites', () => {
  const api = axios.create();
  const mockAPI = new MockAdapter(api);
  const middlewares = [thunk.withExtraArgument(api)];
  const mockStore = configureMockStore<State, Action, AppThunkDispatch>(middlewares);

  beforeEach(() => {
    mockAPI.reset();
  });

  it('loads favorite offers', async () => {
    const offer = makeOffer({ isFavorite: true });
    mockAPI.onGet('/favorite').reply(200, [offer]);
    const store = mockStore();

    await store.dispatch(fetchFavorites());

    expect(store.getActions()).toEqual([
      setFavoritesLoading(true),
      fillFavorites([offer]),
      setFavoritesLoading(false),
    ]);
  });

  it('sets the error when favorites cannot be loaded', async () => {
    mockAPI.onGet('/favorite').reply(500);
    const store = mockStore();

    await store.dispatch(fetchFavorites());

    expect(store.getActions()).toEqual([
      setFavoritesLoading(true),
      setFavoritesError(true),
      setFavoritesLoading(false),
    ]);
  });
});

describe('changeFavoriteStatus', () => {
  const api = axios.create();
  const mockAPI = new MockAdapter(api);
  const middlewares = [thunk.withExtraArgument(api)];
  const mockStore = configureMockStore<State, Action, AppThunkDispatch>(middlewares);

  beforeEach(() => {
    mockAPI.reset();
  });

  it('updates the offer after adding it to favorites', async () => {
    const offer = makeOffer({ id: '1', isFavorite: true });
    mockAPI.onPost('/favorite/1/1').reply(200, offer);
    const store = mockStore();

    await store.dispatch(changeFavoriteStatus('1', true));

    expect(store.getActions()).toEqual([
      updateOffer(offer),
    ]);
  });

  it('rejects when the favorite request fails', async () => {
    mockAPI.onPost('/favorite/1/1').reply(500);
    const store = mockStore();

    await expect(store.dispatch(changeFavoriteStatus('1', true))).rejects.toBeTruthy();
    expect(store.getActions()).toEqual([]);
  });
});

describe('checkAuth', () => {
  const api = axios.create();
  const mockAPI = new MockAdapter(api);
  const middlewares = [thunk.withExtraArgument(api)];
  const mockStore = configureMockStore<State, Action, AppThunkDispatch>(middlewares);

  beforeEach(() => {
    mockAPI.reset();
    localStorage.clear();
  });

  it('authorizes the user and loads favorites', async () => {
    mockAPI.onGet('/login').reply(200, authUser);
    mockAPI.onGet('/favorite').reply(200, []);
    const store = mockStore();

    await store.dispatch(checkAuth());

    expect(localStorage.getItem('six-cities-token')).toBe(authUser.token);
    expect(store.getActions()).toEqual([
      requireAuthorization(AuthorizationStatus.Auth, authUser),
      setFavoritesLoading(true),
      fillFavorites([]),
      setFavoritesLoading(false),
    ]);
  });

  it('sets no authorization when the session check fails', async () => {
    mockAPI.onGet('/login').reply(401);
    const store = mockStore();

    await store.dispatch(checkAuth());

    expect(store.getActions()).toEqual([
      requireAuthorization(AuthorizationStatus.NoAuth),
    ]);
  });
});

describe('login', () => {
  const api = axios.create();
  const mockAPI = new MockAdapter(api);
  const middlewares = [thunk.withExtraArgument(api)];
  const mockStore = configureMockStore<State, Action, AppThunkDispatch>(middlewares);

  beforeEach(() => {
    mockAPI.reset();
    localStorage.clear();
  });

  it('saves the token and authorizes the user', async () => {
    mockAPI.onPost('/login').reply(200, authUser);
    mockAPI.onGet('/favorite').reply(200, []);
    const store = mockStore();

    await store.dispatch(login({ email: authUser.email, password: 'abc123' }));

    expect(localStorage.getItem('six-cities-token')).toBe(authUser.token);
    expect(store.getActions()).toEqual([
      requireAuthorization(AuthorizationStatus.Auth, authUser),
      setFavoritesLoading(true),
      fillFavorites([]),
      setFavoritesLoading(false),
    ]);
  });
});

describe('logout', () => {
  const api = axios.create();
  const mockAPI = new MockAdapter(api);
  const middlewares = [thunk.withExtraArgument(api)];
  const mockStore = configureMockStore<State, Action, AppThunkDispatch>(middlewares);

  beforeEach(() => {
    mockAPI.reset();
    localStorage.clear();
  });

  it('drops the token and clears favorites', async () => {
    localStorage.setItem('six-cities-token', authUser.token);
    mockAPI.onDelete('/logout').reply(204);
    const store = mockStore();

    await store.dispatch(logout());

    expect(localStorage.getItem('six-cities-token')).toBeNull();
    expect(store.getActions()).toEqual([
      fillFavorites([]),
      requireAuthorization(AuthorizationStatus.NoAuth),
    ]);
  });
});
