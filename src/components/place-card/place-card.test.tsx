import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

  it('reports the card under the pointer', async () => {
    const user = userEvent.setup();
    const offer = makeOffer();
    const onActiveOfferChange = vi.fn();

    render(
      <MemoryRouter>
        <PlaceCard offer={offer} onActiveOfferChange={onActiveOfferChange} />
      </MemoryRouter>
    );

    const card = screen.getByText(offer.title).closest('article') as HTMLElement;

    await user.hover(card);
    await user.unhover(card);

    expect(onActiveOfferChange).toHaveBeenNthCalledWith(1, offer.id);
    expect(onActiveOfferChange).toHaveBeenNthCalledWith(2, null);
  });
});
