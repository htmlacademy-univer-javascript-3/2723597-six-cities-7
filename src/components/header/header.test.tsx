import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import { AuthorizationStatus } from '../../constants';
import type { IAuthData } from '../types/auth';
import { reducer } from '../../store/reducer';
import Header from './header';

const user: IAuthData = {
  name: 'Oliver',
  avatarUrl: 'img/avatar.svg',
  isPro: false,
  email: 'oliver@mail.com',
  token: 'secret-token',
};

describe('Header', () => {
  it('renders a sign-in link for a guest', () => {
    const store = configureStore({ reducer });

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('renders the user email for an authorized user', () => {
    const store = configureStore({
      reducer,
      preloadedState: {
        user: {
          authorizationStatus: AuthorizationStatus.Auth,
          user,
        },
      },
    });

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
  });
});
