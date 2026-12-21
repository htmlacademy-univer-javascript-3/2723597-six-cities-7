import { DEFAULT_CITY } from '../constants';
import type { City } from '../types/offer';
import { ActionType, type Action } from './action';

const cityReducer = (state: City = DEFAULT_CITY, action: Action): City => {
  switch (action.type) {
    case ActionType.ChangeCity:
      return action.payload;
    default:
      return state;
  }
};

export { cityReducer };
