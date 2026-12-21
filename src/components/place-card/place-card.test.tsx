import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { makeOffer } from '../../mocks/offer';
import { reducer } from '../../store/reducer';
import type { ActiveOfferChangeHandler } from '../../types/handlers';
import PlaceCard from './place-card';

const renderCard = (offer = makeOffer(), onActiveOfferChange?: ActiveOfferChangeHandler) => {
  const store = configureStore({ reducer });

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<PlaceCard offer={offer} onActiveOfferChange={onActiveOfferChange} />} />
          <Route path="/login" element={<h1>Login page</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('PlaceCard', () => {
  it('renders the offer title, price, type and premium mark', () => {
    const offer = makeOffer({ isPremium: true });

    renderCard(offer);

    expect(screen.getByText(offer.title)).toBeInTheDocument();
    expect(screen.getByText(/€120/)).toBeInTheDocument();
    expect(screen.getByText('Apartment')).toBeInTheDocument();
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  it('reports the card under the pointer', async () => {
    const user = userEvent.setup();
    const offer = makeOffer();
    const onActiveOfferChange = vi.fn();

    renderCard(offer, onActiveOfferChange);

    const card = screen.getByText(offer.title).closest('article') as HTMLElement;

    await user.hover(card);
    await user.unhover(card);

    expect(onActiveOfferChange).toHaveBeenNthCalledWith(1, offer.id);
    expect(onActiveOfferChange).toHaveBeenNthCalledWith(2, null);
  });

  it('opens the login page when a guest marks the offer', async () => {
    const user = userEvent.setup();
    renderCard();

    await user.click(screen.getByRole('button', { name: 'To bookmarks' }));

    expect(screen.getByRole('heading', { name: 'Login page' })).toBeInTheDocument();
  });
});
