import { memo, useCallback, useState } from 'react';
import PlaceCard from '../place-card/place-card';
import type { Offer } from '../../types/offer';

type OffersListProps = {
  offers: Offer[];
  variant?: 'cities' | 'near';
  onActiveOfferChange?: (offerId: string | null) => void;
};

const listClassName = {
  cities: 'cities__places-list places__list tabs__content',
  near: 'near-places__list places__list',
} as const;

function OffersList({ offers, variant = 'cities', onActiveOfferChange }: OffersListProps): JSX.Element {
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const handleActiveOfferChange = useCallback((offerId: string | null) => {
    setActiveOfferId(offerId);
    onActiveOfferChange?.(offerId);
  }, [onActiveOfferChange]);

  return (
    <div
      className={listClassName[variant]}
      data-active-offer-id={activeOfferId ?? ''}
    >
      {offers.map((offer) => (
        <PlaceCard
          key={offer.id}
          offer={offer}
          variant={variant}
          onActiveOfferChange={handleActiveOfferChange}
        />
      ))}
    </div>
  );
}

export default memo(OffersList);
