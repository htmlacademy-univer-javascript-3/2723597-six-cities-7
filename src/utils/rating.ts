import { FULL_RATING_PERCENT, MAX_RATING } from '../constants';

const getRatingWidth = (rating: number): string => `${Math.round(rating) * (FULL_RATING_PERCENT / MAX_RATING)}%`;

export { getRatingWidth };
