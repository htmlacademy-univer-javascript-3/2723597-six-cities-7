import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthorizationStatus } from '../../constants';
import { reducer } from '../../store/reducer';
import BookmarkButton from './bookmark-button';

const { changeFavoriteStatusMock } = vi.hoisted(() => ({
  changeFavoriteStatusMock: vi.fn(),
}));

vi.mock('../../store/api-actions', () => ({
  changeFavoriteStatus: (offerId: string, isFavorite: boolean) => changeFavoriteStatusMock(offerId, isFavorite) as () => Promise<void>,
}));

const renderButton = (authorizationStatus: AuthorizationStatus) => {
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
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<BookmarkButton offerId="1" isFavorite={false} />} />
          <Route path="/login" element={<h1>Login page</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('BookmarkButton', () => {
  beforeEach(() => {
    changeFavoriteStatusMock.mockReset();
    changeFavoriteStatusMock.mockImplementation(() => () => Promise.resolve());
  });

  it('opens the login page for a guest', async () => {
    const user = userEvent.setup();
    renderButton(AuthorizationStatus.NoAuth);

    await user.click(screen.getByRole('button', { name: 'To bookmarks' }));

    expect(screen.getByRole('heading', { name: 'Login page' })).toBeInTheDocument();
    expect(changeFavoriteStatusMock).not.toHaveBeenCalled();
  });

  it('adds the offer to favorites for an authorized user', async () => {
    const user = userEvent.setup();
    renderButton(AuthorizationStatus.Auth);

    await user.click(screen.getByRole('button', { name: 'To bookmarks' }));

    expect(changeFavoriteStatusMock).toHaveBeenCalledWith('1', true);
  });

  it('shows an error when the favorite request fails', async () => {
    const user = userEvent.setup();
    changeFavoriteStatusMock.mockImplementation(() => () => Promise.reject(new Error('Unavailable')));
    renderButton(AuthorizationStatus.Auth);

    await user.click(screen.getByRole('button', { name: 'To bookmarks' }));

    expect(await screen.findByText('Failed to update favorites')).toBeInTheDocument();
  });
});
