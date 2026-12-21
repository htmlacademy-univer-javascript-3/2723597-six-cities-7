import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import { makeOffer } from '../../mocks/offer';
import { reducer } from '../../store/reducer';
import OffersList from './offers-list';

describe('OffersList', () => {
  it('renders a card for every offer', () => {
    const offers = [
      makeOffer({ id: '1', title: 'First apartment' }),
      makeOffer({ id: '2', title: 'Second apartment' }),
    ];

    render(
      <Provider store={configureStore({ reducer })}>
        <MemoryRouter>
          <OffersList offers={offers} />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByText('First apartment')).toBeInTheDocument();
    expect(screen.getByText('Second apartment')).toBeInTheDocument();
  });

  it('marks the card under the pointer', async () => {
    const user = userEvent.setup();
    const offers = [makeOffer({ id: '1', title: 'First apartment' })];

    const { container } = render(
      <Provider store={configureStore({ reducer })}>
        <MemoryRouter>
          <OffersList offers={offers} />
        </MemoryRouter>
      </Provider>
    );

    const card = screen.getByText('First apartment').closest('article');
    const list = container.querySelector('[data-active-offer-id]');

    await user.hover(card as HTMLElement);

    expect(list).toHaveAttribute('data-active-offer-id', '1');

    await user.unhover(card as HTMLElement);

    expect(list).toHaveAttribute('data-active-offer-id', '');
  });
});
