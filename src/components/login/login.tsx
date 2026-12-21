import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ErrorMessage from '../error-message/error-message';
import { useIsMounted } from '../hooks';
import { AppRoute, AuthorizationStatus, CITIES, EMPTY_VALUE, LOGO_SIZE, LOGO_SRC } from '../../constants';
import { changeCity } from '../../store/action';
import { login } from '../../store/api-actions';
import type { AppDispatch } from '../../store';
import { getAuthorizationStatus } from '../../store/selectors';

const PASSWORD_LETTER_REGEXP = /[A-Za-z]/;
const PASSWORD_DIGIT_REGEXP = /\d/;
const LOGIN_ERROR_MESSAGE = 'Failed to sign in';
const PASSWORD_SPACES_MESSAGE = 'Password cannot consist of spaces';
const PASSWORD_FORMAT_MESSAGE = 'Password must contain at least one letter and one number';

const getLoginErrorMessage = (error: unknown): string => {
  if (!axios.isAxiosError<{ message?: string }>(error)) {
    return LOGIN_ERROR_MESSAGE;
  }

  const message = error.response?.data?.message;

  if (message) {
    return message;
  }

  return LOGIN_ERROR_MESSAGE;
};

function Login(): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const authorizationStatus = useSelector(getAuthorizationStatus);
  const isMountedRef = useIsMounted();
  const [email, setEmail] = useState(EMPTY_VALUE);
  const [password, setPassword] = useState(EMPTY_VALUE);
  const [errorMessage, setErrorMessage] = useState(EMPTY_VALUE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [randomCity] = useState(() => CITIES[Math.floor(Math.random() * CITIES.length)]);

  const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const handleCityLinkClick = () => {
    dispatch(changeCity(randomCity));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password.trim() === EMPTY_VALUE) {
      setErrorMessage(PASSWORD_SPACES_MESSAGE);

      return;
    }

    if (!PASSWORD_LETTER_REGEXP.test(password) || !PASSWORD_DIGIT_REGEXP.test(password)) {
      setErrorMessage(PASSWORD_FORMAT_MESSAGE);

      return;
    }

    setErrorMessage(EMPTY_VALUE);
    setIsSubmitting(true);

    dispatch(login({ email, password }))
      .then(() => {
        if (isMountedRef.current) {
          navigate(AppRoute.Main);
        }
      })
      .catch((error: unknown) => {
        if (isMountedRef.current) {
          setErrorMessage(getLoginErrorMessage(error));
          setIsSubmitting(false);
        }
      });
  };

  if (authorizationStatus === AuthorizationStatus.Auth) {
    return <Navigate to={AppRoute.Main} />;
  }

  return (
    <div className="page page--gray page--login">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link" to={AppRoute.Main}>
                <img className="header__logo" src={LOGO_SRC} alt="6 cities logo" width={LOGO_SIZE.Header.width} height={LOGO_SIZE.Header.height} />
              </Link>
            </div>
          </div>
        </div>
      </header>
      <main className="page__main page__main--login">
        <div className="page__login-container container">
          <section className="login">
            <h1 className="login__title">Sign in</h1>
            <form className="login__form form" action="#" method="post" onSubmit={handleSubmit}>
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden">E-mail</label>
                <input
                  className="login__input form__input"
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  value={email}
                  onChange={handleEmailChange}
                />
              </div>
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden">Password</label>
                <input
                  className="login__input form__input"
                  type="password"
                  name="password"
                  placeholder="Password"
                  required
                  value={password}
                  onChange={handlePasswordChange}
                />
              </div>
              {errorMessage && (
                <ErrorMessage message={errorMessage} />
              )}
              <button className="login__submit form__submit button" type="submit" disabled={isSubmitting}>Sign in</button>
            </form>
          </section>
          <section className="locations locations--login locations--current">
            <div className="locations__item">
              <Link
                className="locations__item-link"
                to={AppRoute.Main}
                onClick={handleCityLinkClick}
              >
                <span>{randomCity.name}</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Login;
