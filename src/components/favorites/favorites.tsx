import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import PlaceCard from '../place-card/place-card';
import Header from '../header/header';
import Spinner from '../spinner/spinner';
import { AppRoute } from '../../constants';
import { fetchFavorites } from '../../store/api-actions';
import { changeCity } from '../../store/action';
import type { AppDispatch } from '../../store';
import { getFavoriteOffers, getFavoritesError, getFavoritesLoading } from '../../store/selectors';
import type { City, Offer } from '../../types/offer';

type FavoriteGroup = {
  city: City;
  offers: Offer[];
};

const groupFavoritesByCity = (offers: Offer[]): FavoriteGroup[] => {
  const groups: FavoriteGroup[] = [];

  offers.forEach((offer) => {
    const group = groups.find((item) => item.city.name === offer.city.name);

    if (group) {
      group.offers.push(offer);

      return;
    }

    groups.push({ city: offer.city, offers: [offer] });
  });

  return groups;
};

function Favorites(): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const favoriteOffers = useSelector(getFavoriteOffers);
  const isFavoritesLoading = useSelector(getFavoritesLoading);
  const isFavoritesError = useSelector(getFavoritesError);
  const groups = groupFavoritesByCity(favoriteOffers);
  const isEmpty = groups.length === 0;

  useEffect(() => {
    dispatch(fetchFavorites());
  }, [dispatch]);

  if (isFavoritesLoading) {
    return <Spinner />;
  }

  if (isFavoritesError) {
    return <p style={{ margin: '40px auto', maxWidth: 600, textAlign: 'center' }}>Failed to load offers. The server is unavailable.</p>;
  }

  return (
    <div className={classNames('page', { 'page--favorites-empty': isEmpty })}>
      <Header />
      <main className={classNames('page__main', 'page__main--favorites', { 'page__main--favorites-empty': isEmpty })}>
        <div className="page__favorites-container container">
          {isEmpty ? (
            <section className="favorites favorites--empty">
              <h1 className="visually-hidden">Favorites (empty)</h1>
              <div className="favorites__status-wrapper">
                <b className="favorites__status">Nothing yet saved.</b>
                <p className="favorites__status-description">Save properties to narrow down search or plan your future trips.</p>
              </div>
            </section>
          ) : (
            <section className="favorites">
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {groups.map((group) => (
                  <li className="favorites__locations-items" key={group.city.name}>
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <Link
                          className="locations__item-link"
                          to={AppRoute.Main}
                          onClick={() => dispatch(changeCity(group.city))}
                        >
                          <span>{group.city.name}</span>
                        </Link>
                      </div>
                    </div>
                    <div className="favorites__places">
                      {group.offers.map((offer) => (
                        <PlaceCard key={offer.id} offer={offer} variant="favorites" />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
      <footer className={classNames('footer', { container: !isEmpty })}>
        <Link className="footer__logo-link" to={AppRoute.Main}>
          <img className="footer__logo" src="img/logo.svg" alt="6 cities logo" width={64} height={33} />
        </Link>
      </footer>
    </div>
  );
}

export default Favorites;
