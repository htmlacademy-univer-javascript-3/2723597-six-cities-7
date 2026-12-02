import { useState } from 'react';
import PlaceCard from '../place-card/place-card';
import type { Offer } from '../../types/offer';

type OffersListProps = {
  offers: Offer[];
  variant?: 'cities' | 'near';
};

const listClassName = {
  cities: 'cities__places-list places__list tabs__content',
  near: 'near-places__list places__list',
} as const;

function OffersList({ offers, variant = 'cities' }: OffersListProps): JSX.Element {
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);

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
          onMouseEnter={() => setActiveOfferId(offer.id)}
          onMouseLeave={() => setActiveOfferId(null)}
        />
      ))}
    </div>
  );
}

export default OffersList;
