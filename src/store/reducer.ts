import { combineReducers } from '@reduxjs/toolkit';
import { cityReducer } from './city-reducer';
import { offerReducer } from './offer-reducer';
import { offersReducer } from './offers-reducer';
import { userReducer } from './user-reducer';

const reducer = combineReducers({
  city: cityReducer,
  offers: offersReducer,
  offer: offerReducer,
  user: userReducer,
});

export { reducer };
export type State = ReturnType<typeof reducer>;
