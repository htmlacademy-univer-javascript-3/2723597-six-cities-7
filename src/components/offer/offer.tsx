import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useParams } from 'react-router-dom';
import classNames from 'classnames';
import BookmarkButton from '../bookmark-button/bookmark-button';
import CommentForm from '../comment-form/comment-form';
import ReviewsList from '../review/reviews-list';
import Map from '../map/map';
import Header from '../header/header';
import Spinner from '../spinner/spinner';
import OffersList from './offers-list';
import { AuthorizationStatus, MAX_OFFER_IMAGES } from '../../constants';
import { fetchOffer } from '../../store/api-actions';
import type { AppDispatch } from '../../store';
import { getAuthorizationStatus, getNearbyOffers, getOffer, getOfferError, getOfferLoading, getOfferNotFound, getReviews } from '../../store/selectors';

function OfferPage(): JSX.Element {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const offer = useSelector(getOffer);
  const nearbyOffers = useSelector(getNearbyOffers);
  const reviews = useSelector(getReviews);
  const isOfferLoading = useSelector(getOfferLoading);
  const isOfferNotFound = useSelector(getOfferNotFound);
  const isOfferError = useSelector(getOfferError);
  const authorizationStatus = useSelector(getAuthorizationStatus);

  useEffect(() => {
    if (id) {
      dispatch(fetchOffer(id));
    }
  }, [id, dispatch]);

  if (isOfferNotFound) {
    return <Navigate to="/404" replace />;
  }

  if (isOfferError) {
    return <p style={{ margin: '40px auto', maxWidth: 600, textAlign: 'center' }}>Failed to load offers. The server is unavailable.</p>;
  }

  if (isOfferLoading || !offer || offer.id !== id) {
    return <Spinner />;
  }

  const {
    title,
    type,
    price,
    isFavorite,
    isPremium,
    rating,
    description,
    bedrooms,
    goods,
    host,
    images,
    maxAdults,
  } = offer;

  const ratingWidth = `${Math.round(rating) * 20}%`;
  const offerType = type.charAt(0).toUpperCase() + type.slice(1);
  const bedroomsLabel = `${bedrooms} ${bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}`;
  const adultsLabel = `Max ${maxAdults} ${maxAdults === 1 ? 'adult' : 'adults'}`;
  const galleryImages = images.slice(0, MAX_OFFER_IMAGES);

  return (
    <div className="page">
      <Header />
      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {galleryImages.map((image) => (
                <div className="offer__image-wrapper" key={image}>
                  <img className="offer__image" src={image} alt={title} />
                </div>
              ))}
            </div>
          </div>
          <div className="offer__container container">
            <div className="offer__wrapper">
              {isPremium && (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              )}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">
                  {title}
                </h1>
                <BookmarkButton offerId={offer.id} isFavorite={isFavorite} variant="offer" />
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: ratingWidth }}></span>
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">{rating}</span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">
                  {offerType}
                </li>
                <li className="offer__feature offer__feature--bedrooms">
                  {bedroomsLabel}
                </li>
                <li className="offer__feature offer__feature--adults">
                  {adultsLabel}
                </li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">&euro;{price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {goods.map((good) => (
                    <li className="offer__inside-item" key={good}>
                      {good}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div
                    className={classNames('offer__avatar-wrapper', 'user__avatar-wrapper', {
                      'offer__avatar-wrapper--pro': host.isPro,
                    })}
                  >
                    <img className="offer__avatar user__avatar" src={host.avatarUrl} width={74} height={74} alt="Host avatar" />
                  </div>
                  <span className="offer__user-name">
                    {host.name}
                  </span>
                  {host.isPro && (
                    <span className="offer__user-status">
                      Pro
                    </span>
                  )}
                </div>
                <div className="offer__description">
                  <p className="offer__text">
                    {description}
                  </p>
                </div>
              </div>
              <section className="offer__reviews reviews">
                <ReviewsList reviews={reviews} />
                {authorizationStatus === AuthorizationStatus.Auth && (
                  <CommentForm offerId={offer.id} />
                )}
              </section>
            </div>
          </div>
          <section className="offer__map map">
            <Map city={offer.city} offers={[...nearbyOffers, offer]} activeOfferId={offer.id} />
          </section>
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">Other places in the neighbourhood</h2>
            <OffersList offers={nearbyOffers} variant="near" />
          </section>
        </div>
      </main>
    </div>
  );
}

export default OfferPage;
