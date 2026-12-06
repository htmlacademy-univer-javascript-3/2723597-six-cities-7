import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { makeOffer } from '../../mocks/offer';
import PlaceCard from './place-card';

describe('PlaceCard', () => {
  it('renders the offer title, price, type and premium mark', () => {
    const offer = makeOffer({ isPremium: true });

    render(
      <MemoryRouter>
        <PlaceCard offer={offer} />
      </MemoryRouter>
    );

    expect(screen.getByText(offer.title)).toBeInTheDocument();
    expect(screen.getByText(/€120/)).toBeInTheDocument();
    expect(screen.getByText('Apartment')).toBeInTheDocument();
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });
});
