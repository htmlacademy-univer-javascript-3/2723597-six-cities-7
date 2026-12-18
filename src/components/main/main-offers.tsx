import { memo, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import OffersList from '../offer/offers-list';
import Map from '../map/map';
import Spinner from '../spinner/spinner';
import MainEmpty from './main-empty';
import SortOptions from '../sort-options/sort-options';
import { sortOffers } from '../sort-options/sort-offers';
import { SortType } from '../../constants';
import { getCity, getOffersByCity, getOffersError, getOffersLoading } from '../../store/selectors';

function MainOffers(): JSX.Element {
  const city = useSelector(getCity);
  const offers = useSelector(getOffersByCity);
  const isOffersLoading = useSelector(getOffersLoading);
  const isOffersError = useSelector(getOffersError);
  const [sortType, setSortType] = useState<SortType>(SortType.Popular);
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const sortedOffers = useMemo(
    () => sortOffers(offers, sortType),
    [offers, sortType],
  );

  if (isOffersLoading) {
    return <Spinner />;
  }

  if (isOffersError) {
    return (
      <p style={{ margin: '40px auto', maxWidth: 600, textAlign: 'center' }}>
        Failed to load offers. The server is unavailable.
      </p>
    );
  }

  if (offers.length === 0) {
    return <MainEmpty cityName={city.name} />;
  }

  return (
    <div className="cities">
      <div className="cities__places-container container">
        <section className="cities__places places">
          <h2 className="visually-hidden">Places</h2>
          <b className="places__found">{sortedOffers.length} places to stay in {city.name}</b>
          <SortOptions activeSortType={sortType} onSortTypeChange={setSortType} />
          <OffersList offers={sortedOffers} onActiveOfferChange={setActiveOfferId} />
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
