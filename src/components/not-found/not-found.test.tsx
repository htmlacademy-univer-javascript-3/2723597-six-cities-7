import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import NotFound from './not-found';

describe('NotFound', () => {
  it('renders the missing page message and a link to the main page', () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>
    );

    expect(screen.getByText('404 Not Found')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to the main page' })).toBeInTheDocument();
  });

  it('opens the main page from the link', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/missing']}>
        <Routes>
          <Route path="/missing" element={<NotFound />} />
          <Route path="/" element={<h1>Main page</h1>} />
        </Routes>
      </MemoryRouter>
    );

    await user.click(screen.getByRole('link', { name: 'Go to the main page' }));

    expect(screen.getByRole('heading', { name: 'Main page' })).toBeInTheDocument();
  });
});
