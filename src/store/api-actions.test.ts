import axios from 'axios';
import type { AxiosInstance } from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { configureMockStore } from '@jedmao/redux-mock-store';
import type { ThunkDispatch } from '@reduxjs/toolkit';
import thunk from 'redux-thunk';
import { makeOffer } from '../mocks/offer';
import { reviews } from '../mocks/reviews';
import { fillFavorites, fillOffers, offerFailed, offerLoaded, offerNotFound, offerRequest, reviewsLoaded, setFavoritesError, setFavoritesLoading, setOffersError, setOffersLoading, updateOffer, type Action } from './action';
import { changeFavoriteStatus, fetchFavorites, fetchOffer, fetchOffers, postReview } from './api-actions';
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
});
