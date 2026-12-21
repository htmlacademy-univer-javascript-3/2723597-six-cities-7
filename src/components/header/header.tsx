import { memo, type MouseEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { AppRoute, AuthorizationStatus, LOGO_SIZE, LOGO_SRC } from '../../constants';
import { logout } from '../../store/api-actions';
import type { AppDispatch } from '../../store';
import { getAuthorizationStatus, getFavoriteCount, getUser } from '../../store/selectors';

type HeaderProps = {
  isLogoActive?: boolean;
};

function Header({ isLogoActive = false }: HeaderProps): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const authorizationStatus = useSelector(getAuthorizationStatus);
  const user = useSelector(getUser);
  const favoriteCount = useSelector(getFavoriteCount);
  const handleSignOut = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    void dispatch(logout());
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="header__left">
            <Link
              className={classNames('header__logo-link', { 'header__logo-link--active': isLogoActive })}
              to={AppRoute.Main}
            >
              <img className="header__logo" src={LOGO_SRC} alt="6 cities logo" width={LOGO_SIZE.Header.width} height={LOGO_SIZE.Header.height} />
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
                    <a className="header__nav-link" href="#" onClick={handleSignOut}>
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
  );
}

export default memo(Header);
