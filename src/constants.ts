export const setting = {
  offersCount: 312,
} as const;

export const AppRoute = {
  Main: '/',
  Login: '/login',
  Favorites: '/favorites',
  Offer: '/offer',
} as const;

export const getOfferRoute = (id: string): string => `${AppRoute.Offer}/${id}`;
