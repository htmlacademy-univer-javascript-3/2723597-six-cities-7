import { useSelector } from 'react-redux';
import classNames from 'classnames';
import Header from '../header/header';
import CitiesList from '../cities-list/cities-list';
import MainOffers from './main-offers';
import { EMPTY_COUNT } from '../../constants';
import { getOffersByCity, getOffersError, getOffersLoading } from '../../store/selectors';

function Main(): JSX.Element {
  const offers = useSelector(getOffersByCity);
  const isOffersLoading = useSelector(getOffersLoading);
  const isOffersError = useSelector(getOffersError);
  const isEmpty = !isOffersLoading && !isOffersError && offers.length === EMPTY_COUNT;

  return (
    <div className="page page--gray page--main">
      <Header isLogoActive />
      <main className={classNames('page__main', 'page__main--index', { 'page__main--index-empty': isEmpty })}>
        <h1 className="visually-hidden">Cities</h1>
        <CitiesList />
        <MainOffers />
      </main>
    </div>
  );
}

export default Main;
