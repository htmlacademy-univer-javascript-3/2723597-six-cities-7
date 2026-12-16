import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import { reducer } from '../../store/reducer';
import Main from './main';

vi.mock('../map/map', () => ({
  default: () => <div data-testid="map" />,
}));

describe('Main', () => {
  it('renders the main page and changes the city', async () => {
    const user = userEvent.setup();
    const store = configureStore({ reducer });

    render(
      <Provider store={store}>
        <MemoryRouter>
          <Main />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText(/places to stay in Paris/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Sign in' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Cologne' }));

    expect(screen.getByText(/places to stay in Cologne/)).toBeInTheDocument();
    expect(store.getState().city.name).toBe('Cologne');
  });
});
