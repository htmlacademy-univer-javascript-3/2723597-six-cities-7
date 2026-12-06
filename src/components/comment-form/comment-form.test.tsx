import { render, screen } from '@testing-library/react';
import CommentForm from './comment-form';

describe('CommentForm', () => {
  it('renders the review form', () => {
    render(<CommentForm />);

    expect(screen.getByText('Your review')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Tell how was your stay, what you like and what can be improved')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });
});
