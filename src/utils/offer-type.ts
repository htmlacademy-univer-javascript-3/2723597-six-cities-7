import { FIRST_LETTER_INDEX, REST_OF_WORD_INDEX } from '../constants';
import type { OfferKind } from '../constants';

const getOfferTypeLabel = (type: OfferKind): string => (
  `${type.charAt(FIRST_LETTER_INDEX).toUpperCase()}${type.slice(REST_OF_WORD_INDEX)}`
);

export { getOfferTypeLabel };
