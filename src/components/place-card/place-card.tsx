import { memo } from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import type { Offer } from '../../types/offer';
import { getOfferRoute } from '../../constants';

type PlaceCardProps = {
  offer: Offer;
  variant?: 'cities' | 'near';
  onActiveOfferChange?: (offerId: string | null) => void;
};

const cardClassName = {
  cities: 'cities__card place-card',
  near: 'near-places__card place-card',
} as const;

const imageWrapperClassName = {
  cities: 'cities__image-wrapper place-card__image-wrapper',
  near: 'near-places__image-wrapper place-card__image-wrapper',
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
          <img className="place-card__image" src={previewImage} width={260} height={200} alt="Place image" />
        </Link>
      </div>
      <div className="place-card__info">
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <button
            className={classNames('place-card__bookmark-button', 'button', {
              'place-card__bookmark-button--active': isFavorite,
            })}
            type="button"
          >
            <svg className="place-card__bookmark-icon" width={18} height={19}>
              <use xlinkHref="#icon-bookmark"></use>
            </svg>
            <span className="visually-hidden">{isFavorite ? 'In bookmarks' : 'To bookmarks'}</span>
          </button>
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
