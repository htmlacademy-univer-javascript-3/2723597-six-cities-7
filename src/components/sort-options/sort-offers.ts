import { SortType } from '../../constants';
import type { Offer } from '../../types/offer';

function sortOffers(offers: Offer[], sortType: SortType): Offer[] {
  switch (sortType) {
    case SortType.PriceLowToHigh:
      return [...offers].sort((offerA, offerB) => offerA.price - offerB.price);
    case SortType.PriceHighToLow:
      return [...offers].sort((offerA, offerB) => offerB.price - offerA.price);
    case SortType.TopRatedFirst:
      return [...offers].sort((offerA, offerB) => offerB.rating - offerA.rating);
    default:
      return offers;
  }
}

export { sortOffers };
