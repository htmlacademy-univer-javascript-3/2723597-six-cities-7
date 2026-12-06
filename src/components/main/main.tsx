import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import OffersList from '../offer/offers-list';
import Map from '../map/map';
import CitiesList from '../cities-list/cities-list';
import Spinner from '../spinner/spinner';
import { AppRoute, AuthorizationStatus, CITIES } from '../../constants';
import { changeCity } from '../../store/action';
import { logout } from '../../store/api-actions';
import type { AppDispatch } from '../../store';
import { getOffersByCity, type State } from '../../store/reducer';
import type { City } from '../../types/offer';

function Main(): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const city = useSelector((state: State) => state.city);
  const offers = useSelector(getOffersByCity);
  const isOffersLoading = useSelector((state: State) => state.isOffersLoading);
  const isOffersError = useSelector((state: State) => state.isOffersError);
  const authorizationStatus = useSelector((state: State) => state.authorizationStatus);
  const user = useSelector((state: State) => state.user);
  const favoriteCount = useSelector((state: State) => state.offers.filter((offer) => offer.isFavorite).length);
  const handleCityChange = (selectedCity: City) => {
    dispatch(changeCity(selectedCity));
  };

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link header__logo-link--active" to={AppRoute.Main}>
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width={81} height={41} />
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                {authorizationStatus === AuthorizationStatus.Auth && user ? (
                  <>
                    <li className="header__nav-item user">
                      <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Favorites}>
                        <div
                          className="header__avatar-wrapper user__avatar-wrapper"
                          style={{ backgroundImage: `url(${user.avatarUrl})` }}
                        >
                        </div>
                        <span className="header__user-name user__name">{user.email}</span>
                        <span className="header__favorite-count">{favoriteCount}</span>
                      </Link>
                    </li>
                    <li className="header__nav-item">
                      <a
                        className="header__nav-link"
                        href="#"
                        onClick={(event) => {
                          event.preventDefault();
                          void dispatch(logout());
                        }}
                      >
                        <span className="header__signout">Sign out</span>
                      </a>
                    </li>
                  </>
                ) : (
                  <li className="header__nav-item user">
                    <Link className="header__nav-link header__nav-link--profile" to={AppRoute.Login}>
                      <div className="header__avatar-wrapper user__avatar-wrapper">
                      </div>
                      <span className="header__login">Sign in</span>
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          </div>
        </div>
      </header>
      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <CitiesList cities={CITIES} activeCity={city} onCityChange={handleCityChange} />
        {isOffersLoading && <Spinner />}
        {isOffersError && (
          <p style={{ margin: '40px auto', maxWidth: 600, textAlign: 'center' }}>
            Failed to load offers. The server is unavailable.
          </p>
        )}
        {!isOffersLoading && !isOffersError && (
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
        )}
      </main>
    </div>
  );
}

export default Main;
