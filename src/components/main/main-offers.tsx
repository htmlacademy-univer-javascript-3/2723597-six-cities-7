import { memo, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import OffersList from '../offer/offers-list';
import Map from '../map/map';
import Spinner from '../spinner/spinner';
import ErrorMessage from '../error-message/error-message';
import MainEmpty from './main-empty';
import SortOptions from '../sort-options/sort-options';
import { sortOffers } from '../sort-options/sort-offers';
import { EMPTY_COUNT, ErrorMessageVariant, SINGULAR_COUNT, SortType } from '../../constants';
import type { ActiveOfferId } from '../../types/handlers';
import { getCity, getOffersByCity, getOffersError, getOffersLoading } from '../../store/selectors';

const SERVER_ERROR_MESSAGE = 'Failed to load offers. The server is unavailable.';

function MainOffers(): JSX.Element {
  const city = useSelector(getCity);
  const offers = useSelector(getOffersByCity);
  const isOffersLoading = useSelector(getOffersLoading);
  const isOffersError = useSelector(getOffersError);
  const [sortType, setSortType] = useState<SortType>(SortType.Popular);
  const [activeOfferId, setActiveOfferId] = useState<ActiveOfferId>(null);
  const sortedOffers = useMemo(
    () => sortOffers(offers, sortType),
    [offers, sortType],
  );
  const placesLabel = sortedOffers.length === SINGULAR_COUNT ? 'place' : 'places';

  const handleSortTypeChange = (nextSortType: SortType) => {
    setSortType(nextSortType);
  };

  const handleActiveOfferChange = (offerId: ActiveOfferId) => {
    setActiveOfferId(offerId);
  };

  if (isOffersLoading) {
    return <Spinner />;
  }

  if (isOffersError) {
    return <ErrorMessage message={SERVER_ERROR_MESSAGE} variant={ErrorMessageVariant.Page} />;
  }

  if (offers.length === EMPTY_COUNT) {
    return <MainEmpty cityName={city.name} />;
  }

  return (
    <div className="cities">
      <div className="cities__places-container container">
        <section className="cities__places places">
          <h2 className="visually-hidden">Places</h2>
          <b className="places__found">{sortedOffers.length} {placesLabel} to stay in {city.name}</b>
          <SortOptions activeSortType={sortType} onSortTypeChange={handleSortTypeChange} />
          <OffersList offers={sortedOffers} onActiveOfferChange={handleActiveOfferChange} />
        </section>
        <div className="cities__right-section">
          <section className="cities__map map">
            <Map city={city} offers={sortedOffers} activeOfferId={activeOfferId} />
          </section>
        </div>
      </div>
    </div>
  );
}

export default memo(MainOffers);
