import { render, screen } from '@testing-library/react';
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
});
