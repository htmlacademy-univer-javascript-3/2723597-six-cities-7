import { CITIES } from '../constants';
import { makeOffer } from '../mocks/offer';
import { changeCity, fillOffers } from './action';
import { cityReducer } from './city-reducer';

describe('cityReducer', () => {
  it('returns Paris as the initial city', () => {
    expect(cityReducer(undefined, fillOffers([]))).toEqual(CITIES[0]);
  });

  it('changes the city', () => {
    expect(cityReducer(CITIES[0], changeCity(CITIES[3]))).toEqual(CITIES[3]);
  });

  it('ignores actions from other domains', () => {
    const state = CITIES[1];

    expect(cityReducer(state, fillOffers([makeOffer()]))).toBe(state);
  });
});
