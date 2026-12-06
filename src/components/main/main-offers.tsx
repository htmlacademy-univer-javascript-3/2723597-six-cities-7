import { memo } from 'react';
import { useSelector } from 'react-redux';
import OffersList from '../offer/offers-list';
import Map from '../map/map';
import Spinner from '../spinner/spinner';
import { getCity, getOffersByCity, getOffersError, getOffersLoading } from '../../store/selectors';

function MainOffers(): JSX.Element {
  const city = useSelector(getCity);
  const offers = useSelector(getOffersByCity);
  const isOffersLoading = useSelector(getOffersLoading);
  const isOffersError = useSelector(getOffersError);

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

  return (
    <div className="cities">
      <div className="cities__places-container container">
        <section className="cities__places places">
          <h2 className="visually-hidden">Places</h2>
          <b className="places__found">{offers.length} places to stay in {city.name}</b>
          <form className="places__sorting" action="#" method="get">
            <span className="places__sorting-caption">Sort by</span>
            <span className="places__sorting-type" tabIndex={0}>
              Popular
              <svg className="places__sorting-arrow" width={7} height={4}>
                <use xlinkHref="#icon-arrow-select"></use>
              </svg>
            </span>
            <ul className="places__options places__options--custom places__options--opened">
              <li className="places__option places__option--active" tabIndex={0}>Popular</li>
              <li className="places__option" tabIndex={0}>Price: low to high</li>
              <li className="places__option" tabIndex={0}>Price: high to low</li>
              <li className="places__option" tabIndex={0}>Top rated first</li>
            </ul>
          </form>
          <OffersList offers={offers} />
        </section>
        <div className="cities__right-section">
          <section className="cities__map map">
            <Map city={city} offers={offers} />
          </section>
        </div>
      </div>
    </div>
  );
}

export default memo(MainOffers);
