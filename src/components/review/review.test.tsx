import { render, screen } from '@testing-library/react';
import { reviews } from '../../mocks/reviews';
import Review from './review';

describe('Review', () => {
  it('renders the author, comment and date', () => {
    const review = reviews[0];
    const formattedDate = new Date(review.date).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });

    render(
      <ul>
        <Review review={review} />
      </ul>
    );

    expect(screen.getByText(review.user.name)).toBeInTheDocument();
    expect(screen.getByText(review.comment)).toBeInTheDocument();
    expect(screen.getByText(formattedDate)).toBeInTheDocument();
  });
});
