import type { Review } from '../types/review';

export const reviews: Review[] = [
  {
    id: '1',
    date: '2019-04-24',
    user: {
      name: 'Max',
      avatarUrl: 'img/avatar-max.jpg',
    },
    comment: 'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam. The building is green and from 18th century.',
    rating: 4,
  },
  {
    id: '2',
    date: '2019-05-12',
    user: {
      name: 'Angelina',
      avatarUrl: 'img/avatar-angelina.jpg',
    },
    comment: 'The apartment is bright and close to the canal. The host met us on time and the kitchen had everything we needed for a short stay.',
    rating: 5,
  },
  {
    id: '3',
    date: '2020-01-08',
    user: {
      name: 'Oliver',
      avatarUrl: 'img/avatar.svg',
    },
    comment: 'Comfortable place for a weekend. The bedroom is quiet and the neighbourhood is easy to walk around.',
    rating: 3,
  },
];
