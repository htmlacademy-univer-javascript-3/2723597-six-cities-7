import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { makeOffer } from '../../mocks/offer';
import OffersList from './offers-list';

describe('OffersList', () => {
  it('renders a card for every offer', () => {
    const offers = [
      makeOffer({ id: '1', title: 'First apartment' }),
      makeOffer({ id: '2', title: 'Second apartment' }),
    ];

    render(
      <MemoryRouter>
        <OffersList offers={offers} />
      </MemoryRouter>
    );

    expect(screen.getByText('First apartment')).toBeInTheDocument();
    expect(screen.getByText('Second apartment')).toBeInTheDocument();
  });

  it('marks the card under the pointer', async () => {
    const user = userEvent.setup();
    const offers = [makeOffer({ id: '1', title: 'First apartment' })];

    render(
      <MemoryRouter>
        <OffersList offers={offers} />
      </MemoryRouter>
    );

    const card = screen.getByText('First apartment').closest('article');

    await user.hover(card as HTMLElement);

    expect(document.querySelector('[data-active-offer-id]')).toHaveAttribute('data-active-offer-id', '1');

    await user.unhover(card as HTMLElement);

    expect(document.querySelector('[data-active-offer-id]')).toHaveAttribute('data-active-offer-id', '');
  });
});
