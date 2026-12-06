import { CITIES } from '../constants';
import type { Offer } from '../types/offer';

export const makeOffer = (overrides: Partial<Offer> = {}): Offer => ({
  id: '1',
  title: 'Beautiful apartment',
  type: 'apartment',
  price: 120,
  city: CITIES[0],
  location: CITIES[0].location,
  isFavorite: false,
  isPremium: false,
  rating: 4,
  previewImage: 'img/apartment-01.jpg',
  description: 'A quiet place',
  bedrooms: 2,
  goods: ['Heating'],
  host: {
    name: 'Angelina',
    avatarUrl: 'img/avatar-angelina.jpg',
    isPro: true,
  },
  images: ['img/apartment-01.jpg'],
  maxAdults: 3,
  ...overrides,
});
