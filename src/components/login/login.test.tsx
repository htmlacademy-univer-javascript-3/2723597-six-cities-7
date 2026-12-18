import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AxiosError } from 'axios';
import { AuthorizationStatus } from '../../constants';
import { reducer } from '../../store/reducer';
import Login from './login';

const { loginMock } = vi.hoisted(() => ({
  loginMock: vi.fn(),
}));

vi.mock('../../store/api-actions', () => ({
  login: (data: { email: string; password: string }) => loginMock(data) as () => Promise<void>,
}));

const renderLogin = (authorizationStatus: AuthorizationStatus = AuthorizationStatus.Unknown) => {
  const store = configureStore({
    reducer,
    preloadedState: {
      user: {
        authorizationStatus,
        user: authorizationStatus === AuthorizationStatus.Auth ? {
          name: 'Oliver',
          avatarUrl: 'img/avatar.svg',
          isPro: false,
          email: 'oliver@mail.com',
          token: 'secret-token',
        } : null,
      },
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<h1>Main page</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );

  return store;
};

describe('Login', () => {
  beforeEach(() => {
    loginMock.mockClear();
    loginMock.mockImplementation(() => () => Promise.resolve());
  });

  it('renders the sign-in form', () => {
    renderLogin();

    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
  });

  it('opens the main page when the user is already authorized', () => {
    renderLogin(AuthorizationStatus.Auth);

    expect(screen.getByRole('heading', { name: 'Main page' })).toBeInTheDocument();
  });

  it('shows an error when the password consists of spaces', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByPlaceholderText('Email'), 'user@mail.com');
    await user.type(screen.getByPlaceholderText('Password'), '   ');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(screen.getByText('Password cannot consist of spaces')).toBeInTheDocument();
    expect(loginMock).not.toHaveBeenCalled();
  });

  it('shows an error when the password has no letter or digit', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByPlaceholderText('Email'), 'user@mail.com');
    await user.type(screen.getByPlaceholderText('Password'), 'password');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(screen.getByText('Password must contain at least one letter and one number')).toBeInTheDocument();
    expect(loginMock).not.toHaveBeenCalled();
  });

  it('sends the form and opens the main page', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByPlaceholderText('Email'), 'user@mail.com');
    await user.type(screen.getByPlaceholderText('Password'), 'abc123');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(loginMock).toHaveBeenCalledWith({
      email: 'user@mail.com',
      password: 'abc123',
    });
    expect(await screen.findByRole('heading', { name: 'Main page' })).toBeInTheDocument();
  });

  it('shows the server error when authorization fails', async () => {
    const user = userEvent.setup();
    loginMock.mockImplementation(() => () => Promise.reject(new AxiosError(
      'Bad request',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      {
        data: { message: 'Email is invalid' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {} as never,
      },
    )));
    renderLogin();

    await user.type(screen.getByPlaceholderText('Email'), 'user@mail.com');
    await user.type(screen.getByPlaceholderText('Password'), 'abc123');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByText('Email is invalid')).toBeInTheDocument();
  });

  it('opens the main page with a random city selected', async () => {
    const user = userEvent.setup();
    const randomSpy = vi.spyOn(Math, 'random').mockReturnValue(0.2);
    const store = renderLogin();

    await user.click(screen.getByRole('link', { name: 'Cologne' }));

    expect(screen.getByRole('heading', { name: 'Main page' })).toBeInTheDocument();
    expect(store.getState().city.name).toBe('Cologne');
    randomSpy.mockRestore();
  });
});
