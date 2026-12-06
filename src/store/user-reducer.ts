import { AuthorizationStatus } from '../constants';
import type { IAuthData } from '../components/types/auth';
import { ActionType, type Action } from './action';

type UserState = {
  authorizationStatus: AuthorizationStatus;
  user: IAuthData | null;
};

const initialState: UserState = {
  authorizationStatus: AuthorizationStatus.Unknown,
  user: null,
};

const userReducer = (state: UserState = initialState, action: Action): UserState => {
  switch (action.type) {
    case ActionType.RequireAuthorization:
      return {
        authorizationStatus: action.payload.authorizationStatus,
        user: action.payload.authorizationStatus === AuthorizationStatus.Auth ? action.payload.user : null,
      };
    default:
      return state;
  }
};

export { userReducer };
