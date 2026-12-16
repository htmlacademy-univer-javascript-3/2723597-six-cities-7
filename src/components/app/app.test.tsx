import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { reducer } from '../../store/reducer';
import App from './app';

vi.mock('../map/map', () => ({
  default: () => <div data-testid="map" />,
}));

describe('App', () => {
  it('renders the main page on the root route', () => {
    const store = configureStore({ reducer });

    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    expect(screen.getByText(/places to stay in Paris/)).toBeInTheDocument();
    expect(screen.getByTestId('map')).toBeInTheDocument();
  });
});
