import { render, screen } from '@testing-library/react';
import Spinner from './spinner';

describe('Spinner', () => {
  it('renders a loading status', () => {
    render(<Spinner />);

    expect(screen.getByRole('status', { name: 'Loading offers' })).toBeInTheDocument();
  });
});
