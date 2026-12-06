import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import PlaceCard from '../place-card/place-card';
import Header from '../header/header';
import Spinner from '../spinner/spinner';
import { AppRoute } from '../../constants';
import { getFavoriteOffers, getOffersError, getOffersLoading } from '../../store/selectors';

function Favorites(): JSX.Element {
  const favoriteOffers = useSelector(getFavoriteOffers);
  const isOffersLoading = useSelector(getOffersLoading);
  const isOffersError = useSelector(getOffersError);

  if (isOffersLoading) {
    return <Spinner />;
  }

  if (isOffersError) {
    return <p style={{ margin: '40px auto', maxWidth: 600, textAlign: 'center' }}>Failed to load offers. The server is unavailable.</p>;
  }

  return (
    <div className="page">
      <Header />
      <main className="page__main page__main--favorites">
        <div className="page__favorites-container container">
          <section className="favorites">
            <h1 className="favorites__title">Saved listing</h1>
            <ul className="favorites__list">
              <li className="favorites__locations-items">
                <div className="favorites__locations locations locations--current">
                  <div className="locations__item">
                    <Link className="locations__item-link" to={AppRoute.Main}>
                      <span>Amsterdam</span>
                    </Link>
                  </div>
                </div>
                <div className="favorites__places">
                  {favoriteOffers.map((offer) => (
                    <PlaceCard key={offer.id} offer={offer} />
                  ))}
                </div>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <footer className="footer container">
        <Link className="footer__logo-link" to={AppRoute.Main}>
          <img className="footer__logo" src="img/logo.svg" alt="6 cities logo" width={64} height={33} />
        </Link>
      </footer>
    </div>
  );
}

export default Favorites;
