import { memo } from 'react';
import { Link } from 'react-router-dom';
import BookmarkButton from '../bookmark-button/bookmark-button';
import type { Offer } from '../../types/offer';
import { getOfferRoute } from '../../constants';

type PlaceCardProps = {
  offer: Offer;
  variant?: 'cities' | 'near' | 'favorites';
  onActiveOfferChange?: (offerId: string | null) => void;
};

const cardClassName = {
  cities: 'cities__card place-card',
  near: 'near-places__card place-card',
  favorites: 'favorites__card place-card',
} as const;

const imageWrapperClassName = {
  cities: 'cities__image-wrapper place-card__image-wrapper',
  near: 'near-places__image-wrapper place-card__image-wrapper',
  favorites: 'favorites__image-wrapper place-card__image-wrapper',
} as const;

const infoClassName = {
  cities: 'place-card__info',
  near: 'place-card__info',
  favorites: 'favorites__card-info place-card__info',
} as const;

const imageSize = {
  cities: { width: 260, height: 200 },
  near: { width: 260, height: 200 },
  favorites: { width: 150, height: 110 },
} as const;

function PlaceCard({ offer, variant = 'cities', onActiveOfferChange }: PlaceCardProps): JSX.Element {
  const { id, title, type, price, previewImage, isPremium, isFavorite, rating } = offer;
  const ratingWidth = `${Math.round(rating) * 20}%`;
  const offerType = type.charAt(0).toUpperCase() + type.slice(1);
  const handleMouseEnter = () => {
    onActiveOfferChange?.(id);
  };
  const handleMouseLeave = () => {
    onActiveOfferChange?.(null);
  };

  return (
    <article
      className={cardClassName[variant]}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className={imageWrapperClassName[variant]}>
        <Link to={getOfferRoute(id)}>
          <img className="place-card__image" src={previewImage} width={imageSize[variant].width} height={imageSize[variant].height} alt="Place image" />
        </Link>
      </div>
      <div className={infoClassName[variant]}>
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <BookmarkButton offerId={id} isFavorite={isFavorite} />
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{ width: ratingWidth }}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
          <Link to={getOfferRoute(id)}>{title}</Link>
        </h2>
        <p className="place-card__type">{offerType}</p>
      </div>
    </article>
  );
}

export default memo(PlaceCard);
