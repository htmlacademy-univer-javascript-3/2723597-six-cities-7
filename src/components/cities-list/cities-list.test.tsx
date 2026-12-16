import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { CITIES } from '../../constants';
import { reducer } from '../../store/reducer';
import CitiesList from './cities-list';

describe('CitiesList', () => {
  it('renders every city', () => {
    const store = configureStore({ reducer });

    render(
      <Provider store={store}>
        <CitiesList />
      </Provider>
    );

    CITIES.forEach((city) => {
      expect(screen.getByText(city.name)).toBeInTheDocument();
    });
  });

  it('makes the clicked city active', async () => {
    const user = userEvent.setup();
    const store = configureStore({ reducer });

    render(
      <Provider store={store}>
        <CitiesList />
      </Provider>
    );

    expect(screen.getByRole('link', { name: 'Paris' })).toHaveClass('tabs__item--active');

    await user.click(screen.getByRole('link', { name: 'Cologne' }));

    expect(screen.getByRole('link', { name: 'Cologne' })).toHaveClass('tabs__item--active');
    expect(store.getState().city.name).toBe('Cologne');
  });
});
