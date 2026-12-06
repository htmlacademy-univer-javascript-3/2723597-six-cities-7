import { CITIES } from '../constants';
import type { City } from '../types/offer';
import { ActionType, type Action } from './action';

const cityReducer = (state: City = CITIES[0], action: Action): City => {
  switch (action.type) {
    case ActionType.ChangeCity:
      return action.payload;
    default:
      return state;
  }
};

export { cityReducer };
