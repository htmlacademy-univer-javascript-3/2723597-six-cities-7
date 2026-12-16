import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CommentForm from './comment-form';

describe('CommentForm', () => {
  it('renders the review form', () => {
    render(<CommentForm />);

    expect(screen.getByText('Your review')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Tell how was your stay, what you like and what can be improved')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();
  });

  it('stores the selected rating and the comment', async () => {
    const user = userEvent.setup();
    render(<CommentForm />);

    await user.click(screen.getByTitle('perfect'));
    await user.type(screen.getByPlaceholderText('Tell how was your stay, what you like and what can be improved'), 'Nice stay');

    expect(screen.getByDisplayValue('5')).toBeChecked();
    expect(screen.getByPlaceholderText('Tell how was your stay, what you like and what can be improved')).toHaveValue('Nice stay');
  });
});
