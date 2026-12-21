import type { City } from './types/offer';

export const AuthorizationStatus = {
  Auth: 'AUTH',
  NoAuth: 'NO_AUTH',
  Unknown: 'UNKNOWN',
} as const;

export type AuthorizationStatus = typeof AuthorizationStatus[keyof typeof AuthorizationStatus];

const DEFAULT_CITY_INDEX = 0;

export const CITIES: City[] = [
  {
    name: 'Paris',
    location: {
      latitude: 48.85661,
      longitude: 2.351499,
      zoom: 13,
    },
  },
  {
    name: 'Cologne',
    location: {
      latitude: 50.938361,
      longitude: 6.959974,
      zoom: 13,
    },
  },
  {
    name: 'Brussels',
    location: {
      latitude: 50.846557,
      longitude: 4.351697,
      zoom: 13,
    },
  },
  {
    name: 'Amsterdam',
    location: {
      latitude: 52.37454,
      longitude: 4.897976,
      zoom: 13,
    },
  },
  {
    name: 'Hamburg',
    location: {
      latitude: 53.550341,
      longitude: 10.000654,
      zoom: 13,
    },
  },
  {
    name: 'Dusseldorf',
    location: {
      latitude: 51.225402,
      longitude: 6.776314,
      zoom: 13,
    },
  },
];

export const DEFAULT_CITY = CITIES[DEFAULT_CITY_INDEX];

export const AppRoute = {
  Main: '/',
  Login: '/login',
  Favorites: '/favorites',
  Offer: '/offer',
  NotFound: '/404',
} as const;

export const getOfferRoute = (id: string): string => `${AppRoute.Offer}/${id}`;

export const SortType = {
  Popular: 'Popular',
  PriceLowToHigh: 'Price: low to high',
  PriceHighToLow: 'Price: high to low',
  TopRatedFirst: 'Top rated first',
} as const;

export type SortType = typeof SortType[keyof typeof SortType];

export const MAX_OFFER_IMAGES = 6;

export const MAX_RATING = 5;

export const FULL_RATING_PERCENT = 100;

export const SINGULAR_COUNT = 1;

export const FavoriteStatus = {
  Added: 1,
  Removed: 0,
} as const;

export const ApiRoute = {
  Offers: '/offers',
  Favorite: '/favorite',
  Login: '/login',
  Logout: '/logout',
  Comments: '/comments',
} as const;

export const AUTH_HEADER = 'X-Token';

export const TILE_LAYER_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

export const TILE_LAYER_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

export const LOGO_SIZE = {
  Header: { width: 81, height: 41 },
  Footer: { width: 64, height: 33 },
} as const;

export const LOGO_SRC = 'img/logo.svg';

export const IconHref = {
  ArrowSelect: '#icon-arrow-select',
  Bookmark: '#icon-bookmark',
  Star: '#icon-star',
} as const;

export const PlaceCardVariant = {
  Cities: 'cities',
  Near: 'near',
  Favorites: 'favorites',
} as const;

export type PlaceCardVariant = typeof PlaceCardVariant[keyof typeof PlaceCardVariant];

export const OffersListVariant = {
  Cities: 'cities',
  Near: 'near',
} as const;

export type OffersListVariant = typeof OffersListVariant[keyof typeof OffersListVariant];

export const BookmarkButtonVariant = {
  Card: 'card',
  Offer: 'offer',
} as const;

export type BookmarkButtonVariant = typeof BookmarkButtonVariant[keyof typeof BookmarkButtonVariant];

export const ErrorMessageVariant = {
  Page: 'page',
  Form: 'form',
  Inline: 'inline',
} as const;

export type ErrorMessageVariant = typeof ErrorMessageVariant[keyof typeof ErrorMessageVariant];

export const OfferKind = {
  Apartment: 'apartment',
  Room: 'room',
  House: 'house',
  Hotel: 'hotel',
} as const;

export type OfferKind = typeof OfferKind[keyof typeof OfferKind];

export const EMPTY_COUNT = 0;

export const FIRST_LETTER_INDEX = 0;

export const REST_OF_WORD_INDEX = 1;

export const EMPTY_VALUE = '';

export const SORT_CONTROL_TAB_INDEX = 0;

export const ReviewDateFormat = {
  Month: 'long',
  Year: 'numeric',
} as const;

export const REVIEW_DATE_LOCALE = 'en-US';
