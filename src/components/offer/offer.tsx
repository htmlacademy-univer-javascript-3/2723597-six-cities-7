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
import ErrorMessage from '../error-message/error-message';
import OffersList from './offers-list';
import { AppRoute, AuthorizationStatus, BookmarkButtonVariant, ErrorMessageVariant, MAX_OFFER_IMAGES, OffersListVariant, SINGULAR_COUNT } from '../../constants';
import { fetchOffer } from '../../store/api-actions';
import type { AppDispatch } from '../../store';
import { getAuthorizationStatus, getNearbyOffers, getOffer, getOfferError, getOfferLoading, getOfferNotFound, getReviews, getReviewsCount } from '../../store/selectors';
import { getOfferTypeLabel, getRatingWidth } from '../../utils';

const SERVER_ERROR_MESSAGE = 'Failed to load offers. The server is unavailable.';
const HOST_AVATAR_SIZE = 74;

function OfferPage(): JSX.Element {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const offer = useSelector(getOffer);
  const nearbyOffers = useSelector(getNearbyOffers);
  const reviews = useSelector(getReviews);
  const reviewsCount = useSelector(getReviewsCount);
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
    return <Navigate to={AppRoute.NotFound} replace />;
  }

  if (isOfferError) {
    return <ErrorMessage message={SERVER_ERROR_MESSAGE} variant={ErrorMessageVariant.Page} />;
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

  const ratingWidth = getRatingWidth(rating);
  const offerType = getOfferTypeLabel(type);
  const bedroomsLabel = `${bedrooms} ${bedrooms === SINGULAR_COUNT ? 'Bedroom' : 'Bedrooms'}`;
  const adultsLabel = `Max ${maxAdults} ${maxAdults === SINGULAR_COUNT ? 'adult' : 'adults'}`;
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
                <BookmarkButton offerId={offer.id} isFavorite={isFavorite} variant={BookmarkButtonVariant.Offer} />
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
                    <img className="offer__avatar user__avatar" src={host.avatarUrl} width={HOST_AVATAR_SIZE} height={HOST_AVATAR_SIZE} alt="Host avatar" />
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
                <ReviewsList reviews={reviews} reviewsCount={reviewsCount} />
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
            <OffersList offers={nearbyOffers} variant={OffersListVariant.Near} />
          </section>
        </div>
      </main>
    </div>
  );
}

export default OfferPage;
