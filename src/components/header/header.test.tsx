import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthorizationStatus } from '../../constants';
import type { IAuthData } from '../types/auth';
import { reducer } from '../../store/reducer';
import Header from './header';

const { logoutAction } = vi.hoisted(() => ({
  logoutAction: { type: 'LOGOUT' },
}));

vi.mock('../../store/api-actions', () => ({
  logout: () => logoutAction,
}));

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

  it('opens the login page from the sign-in link', async () => {
    const userEvents = userEvent.setup();
    const store = configureStore({ reducer });

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/']}>
          <Routes>
            <Route path="/" element={<Header />} />
            <Route path="/login" element={<h1>Login page</h1>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    await userEvents.click(screen.getByRole('link', { name: 'Sign in' }));

    expect(screen.getByRole('heading', { name: 'Login page' })).toBeInTheDocument();
  });

  it('dispatches logout when the user signs out', async () => {
    const userEvents = userEvent.setup();
    const store = configureStore({
      reducer,
      preloadedState: {
        user: {
          authorizationStatus: AuthorizationStatus.Auth,
          user,
        },
      },
    });
    const dispatchSpy = vi.spyOn(store, 'dispatch');

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );

    await userEvents.click(screen.getByText('Sign out'));

    expect(dispatchSpy).toHaveBeenCalledWith(logoutAction);
  });
});
