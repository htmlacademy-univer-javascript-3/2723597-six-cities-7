import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { reducer } from '../../store/reducer';
import CommentForm from './comment-form';

const { postReviewMock } = vi.hoisted(() => ({
  postReviewMock: vi.fn(),
}));

vi.mock('../../store/api-actions', () => ({
  postReview: (offerId: string, review: { comment: string; rating: number }) => postReviewMock(offerId, review) as () => Promise<void>,
}));

const renderForm = () => {
  const store = configureStore({ reducer });

  render(
    <Provider store={store}>
      <CommentForm offerId="1" />
    </Provider>
  );
};

describe('CommentForm', () => {
  beforeEach(() => {
    postReviewMock.mockReset();
    postReviewMock.mockImplementation(() => () => Promise.resolve());
  });

  it('renders the review form', () => {
    renderForm();

    expect(screen.getByText('Your review')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Tell how was your stay, what you like and what can be improved')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();
  });

  it('stores the selected rating and the comment', async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByTitle('perfect'));
    await user.type(screen.getByPlaceholderText('Tell how was your stay, what you like and what can be improved'), 'Nice stay');

    expect(screen.getByDisplayValue('5')).toBeChecked();
    expect(screen.getByPlaceholderText('Tell how was your stay, what you like and what can be improved')).toHaveValue('Nice stay');
    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();
  });

  it('sends the review when the rating and the comment are filled', async () => {
    const user = userEvent.setup();
    const comment = 'A quiet cozy place with a bright kitchen and a comfortable bed.';
    renderForm();

    await user.click(screen.getByTitle('perfect'));
    await user.click(screen.getByPlaceholderText('Tell how was your stay, what you like and what can be improved'));
    await user.paste(comment);
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(postReviewMock).toHaveBeenCalledWith('1', { comment, rating: 5 });
    expect(screen.getByPlaceholderText('Tell how was your stay, what you like and what can be improved')).toHaveValue('');
  });

  it('blocks the form while the review is sending', async () => {
    const user = userEvent.setup();
    const comment = 'A quiet cozy place with a bright kitchen and a comfortable bed.';
    let finishReview: (value?: void | PromiseLike<void>) => void = () => undefined;
    postReviewMock.mockImplementation(() => () => new Promise<void>((resolve) => {
      finishReview = resolve;
    }));
    renderForm();
    const reviewField = screen.getByPlaceholderText('Tell how was your stay, what you like and what can be improved');

    await user.click(screen.getByTitle('perfect'));
    await user.click(reviewField);
    await user.paste(comment);
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(reviewField).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();

    finishReview();

    await waitFor(() => {
      expect(reviewField).toBeEnabled();
    });
    expect(reviewField).toHaveValue('');
  });
});
