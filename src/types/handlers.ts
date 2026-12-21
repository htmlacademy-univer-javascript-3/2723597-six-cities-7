import type { SortType } from '../constants';

export type ActiveOfferId = string | null;

export type ActiveOfferChangeHandler = (offerId: ActiveOfferId) => void;

export type SortTypeChangeHandler = (sortType: SortType) => void;
