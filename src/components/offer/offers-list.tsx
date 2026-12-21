import { memo, useCallback, useState } from 'react';
import PlaceCard from '../place-card/place-card';
import type { Offer } from '../../types/offer';
import type { ActiveOfferChangeHandler, ActiveOfferId } from '../../types/handlers';
import { EMPTY_VALUE, OffersListVariant, PlaceCardVariant } from '../../constants';

type OffersListProps = {
  offers: Offer[];
  variant?: OffersListVariant;
  onActiveOfferChange?: ActiveOfferChangeHandler;
};

const listClassName = {
  [OffersListVariant.Cities]: 'cities__places-list places__list tabs__content',
  [OffersListVariant.Near]: 'near-places__list places__list',
} as const;

const cardVariant = {
  [OffersListVariant.Cities]: PlaceCardVariant.Cities,
  [OffersListVariant.Near]: PlaceCardVariant.Near,
} as const;

function OffersList({ offers, variant = OffersListVariant.Cities, onActiveOfferChange }: OffersListProps): JSX.Element {
  const [activeOfferId, setActiveOfferId] = useState<ActiveOfferId>(null);

  const handleActiveOfferChange = useCallback((offerId: ActiveOfferId) => {
    setActiveOfferId(offerId);
    onActiveOfferChange?.(offerId);
  }, [onActiveOfferChange]);

  return (
    <div
      className={listClassName[variant]}
      data-active-offer-id={activeOfferId ?? EMPTY_VALUE}
    >
      {offers.map((offer) => (
        <PlaceCard
          key={offer.id}
          offer={offer}
          variant={cardVariant[variant]}
          onActiveOfferChange={handleActiveOfferChange}
        />
      ))}
    </div>
  );
}

export default memo(OffersList);
