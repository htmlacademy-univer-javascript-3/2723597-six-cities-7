import { render, screen } from '@testing-library/react';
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
});
