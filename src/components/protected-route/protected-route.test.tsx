import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthorizationStatus } from '../../constants';
import type { IAuthData } from '../types/auth';
import { reducer } from '../../store/reducer';
import { ProtectedRoute } from './protected-route';

const user: IAuthData = {
  name: 'Oliver',
  avatarUrl: 'img/avatar.svg',
  isPro: false,
  email: 'oliver@mail.com',
  token: 'secret-token',
};

const renderRoute = (authorizationStatus: AuthorizationStatus) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      user: {
        authorizationStatus,
        user: authorizationStatus === AuthorizationStatus.Auth ? user : null,
      },
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/favorites']}>
        <Routes>
          <Route path="/favorites" element={<ProtectedRoute />}>
            <Route index element={<h1>Private content</h1>} />
          </Route>
          <Route path="/login" element={<h1>Login page</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('ProtectedRoute', () => {
  it('renders a spinner while authorization is unknown', () => {
    renderRoute(AuthorizationStatus.Unknown);

    expect(screen.getByRole('status', { name: 'Loading offers' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Private content' })).not.toBeInTheDocument();
  });

  it('renders the private page for an authorized user', () => {
    renderRoute(AuthorizationStatus.Auth);

    expect(screen.getByRole('heading', { name: 'Private content' })).toBeInTheDocument();
  });

  it('redirects a guest to the login page', () => {
    renderRoute(AuthorizationStatus.NoAuth);

    expect(screen.getByRole('heading', { name: 'Login page' })).toBeInTheDocument();
  });
});
