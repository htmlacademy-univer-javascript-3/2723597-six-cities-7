import { AuthorizationStatus, CITIES } from '../constants';
import type { IAuthData } from '../components/types/auth';
import { changeCity, requireAuthorization } from './action';
import { userReducer } from './user-reducer';

const user: IAuthData = {
  name: 'Oliver',
  avatarUrl: 'img/avatar.svg',
  isPro: false,
  email: 'oliver@mail.com',
  token: 'secret-token',
};

describe('userReducer', () => {
  it('returns unknown status as the initial state', () => {
    expect(userReducer(undefined, changeCity(CITIES[0]))).toEqual({
      authorizationStatus: AuthorizationStatus.Unknown,
      user: null,
    });
  });

  it('saves the authorized user', () => {
    expect(userReducer(undefined, requireAuthorization(AuthorizationStatus.Auth, user))).toEqual({
      authorizationStatus: AuthorizationStatus.Auth,
      user,
    });
  });

  it('clears the user when authorization is lost', () => {
    const state = userReducer(undefined, requireAuthorization(AuthorizationStatus.Auth, user));
    const nextState = userReducer(state, requireAuthorization(AuthorizationStatus.NoAuth, user));

    expect(nextState).toEqual({
      authorizationStatus: AuthorizationStatus.NoAuth,
      user: null,
    });
  });

  it('ignores actions from other domains', () => {
    const state = userReducer(undefined, changeCity(CITIES[0]));

    expect(userReducer(state, changeCity(CITIES[1]))).toBe(state);
  });
});
