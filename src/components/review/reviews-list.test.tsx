import { render, screen } from '@testing-library/react';
import { reviews } from '../../mocks/reviews';
import ReviewsList from './reviews-list';

describe('ReviewsList', () => {
  it('renders the review count and comments', () => {
    render(<ReviewsList reviews={reviews} reviewsCount={12} />);

    expect(screen.getByRole('heading', { name: 'Reviews · 12' })).toBeInTheDocument();
    expect(screen.getByText(reviews[0].comment)).toBeInTheDocument();
    expect(screen.getByText(reviews[0].user.name)).toBeInTheDocument();
  });
});
