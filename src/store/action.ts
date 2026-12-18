import type { AuthorizationStatus } from '../constants';
import type { IAuthData } from '../components/types/auth';
import type { City, Offer } from '../types/offer';
import type { Review } from '../types/review';

export const ActionType = {
  ChangeCity: 'city/change',
  FillOffers: 'offers/fill',
  SetOffersLoading: 'offers/setLoading',
  SetOffersError: 'offers/setError',
  FillFavorites: 'offers/fillFavorites',
  SetFavoritesLoading: 'offers/setFavoritesLoading',
  SetFavoritesError: 'offers/setFavoritesError',
  UpdateOffer: 'offers/update',
  RequireAuthorization: 'user/requireAuthorization',
  OfferRequest: 'offer/request',
  OfferLoaded: 'offer/loaded',
  OfferNotFound: 'offer/notFound',
  OfferFailed: 'offer/failed',
  ReviewsLoaded: 'offer/reviewsLoaded',
} as const;

export type ChangeCityAction = {
  type: typeof ActionType.ChangeCity;
  payload: City;
};

export type FillOffersAction = {
  type: typeof ActionType.FillOffers;
  payload: Offer[];
};

export type SetOffersLoadingAction = {
  type: typeof ActionType.SetOffersLoading;
  payload: boolean;
};

export type SetOffersErrorAction = {
  type: typeof ActionType.SetOffersError;
  payload: boolean;
};

export type FillFavoritesAction = {
  type: typeof ActionType.FillFavorites;
  payload: Offer[];
};

export type SetFavoritesLoadingAction = {
  type: typeof ActionType.SetFavoritesLoading;
  payload: boolean;
};

export type SetFavoritesErrorAction = {
  type: typeof ActionType.SetFavoritesError;
  payload: boolean;
};

export type UpdateOfferAction = {
  type: typeof ActionType.UpdateOffer;
  payload: Offer;
};

export type RequireAuthorizationPayload = {
  authorizationStatus: AuthorizationStatus;
  user: IAuthData | null;
};

export type RequireAuthorizationAction = {
  type: typeof ActionType.RequireAuthorization;
  payload: RequireAuthorizationPayload;
};

export type OfferLoadedPayload = {
  offer: Offer;
  nearbyOffers: Offer[];
  reviews: Review[];
};

export type OfferRequestAction = {
  type: typeof ActionType.OfferRequest;
};

export type OfferLoadedAction = {
  type: typeof ActionType.OfferLoaded;
  payload: OfferLoadedPayload;
};

export type OfferNotFoundAction = {
  type: typeof ActionType.OfferNotFound;
};

export type OfferFailedAction = {
  type: typeof ActionType.OfferFailed;
};

export type ReviewsLoadedAction = {
  type: typeof ActionType.ReviewsLoaded;
  payload: Review[];
};

export type Action = ChangeCityAction | FillOffersAction | SetOffersLoadingAction | SetOffersErrorAction | FillFavoritesAction | SetFavoritesLoadingAction | SetFavoritesErrorAction | UpdateOfferAction | RequireAuthorizationAction | OfferRequestAction | OfferLoadedAction | OfferNotFoundAction | OfferFailedAction | ReviewsLoadedAction;

export const changeCity = (city: City): ChangeCityAction => ({
  type: ActionType.ChangeCity,
  payload: city,
});

export const fillOffers = (offers: Offer[]): FillOffersAction => ({
  type: ActionType.FillOffers,
  payload: offers,
});

export const setOffersLoading = (isOffersLoading: boolean): SetOffersLoadingAction => ({
  type: ActionType.SetOffersLoading,
  payload: isOffersLoading,
});

export const setOffersError = (isOffersError: boolean): SetOffersErrorAction => ({
  type: ActionType.SetOffersError,
  payload: isOffersError,
});

export const fillFavorites = (offers: Offer[]): FillFavoritesAction => ({
  type: ActionType.FillFavorites,
  payload: offers,
});

export const setFavoritesLoading = (isFavoritesLoading: boolean): SetFavoritesLoadingAction => ({
  type: ActionType.SetFavoritesLoading,
  payload: isFavoritesLoading,
});

export const setFavoritesError = (isFavoritesError: boolean): SetFavoritesErrorAction => ({
  type: ActionType.SetFavoritesError,
  payload: isFavoritesError,
});

export const updateOffer = (offer: Offer): UpdateOfferAction => ({
  type: ActionType.UpdateOffer,
  payload: offer,
});

export const offerRequest = (): OfferRequestAction => ({
  type: ActionType.OfferRequest,
});

export const offerLoaded = (payload: OfferLoadedPayload): OfferLoadedAction => ({
  type: ActionType.OfferLoaded,
  payload,
});

export const offerNotFound = (): OfferNotFoundAction => ({
  type: ActionType.OfferNotFound,
});

export const offerFailed = (): OfferFailedAction => ({
  type: ActionType.OfferFailed,
});

export const reviewsLoaded = (reviews: Review[]): ReviewsLoadedAction => ({
  type: ActionType.ReviewsLoaded,
  payload: reviews,
});

export const requireAuthorization = (
  authorizationStatus: AuthorizationStatus,
  user: IAuthData | null = null,
): RequireAuthorizationAction => ({
  type: ActionType.RequireAuthorization,
  payload: {
    authorizationStatus,
    user,
  },
});
