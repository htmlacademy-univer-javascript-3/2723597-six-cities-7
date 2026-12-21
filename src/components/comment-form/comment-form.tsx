import { Fragment, useState, type ChangeEvent, type FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import ErrorMessage from '../error-message/error-message';
import { useIsMounted } from '../hooks';
import { postReview } from '../../store/api-actions';
import type { AppDispatch } from '../../store';
import { EMPTY_VALUE, IconHref } from '../../constants';

type CommentFormProps = {
  offerId: string;
};

const COMMENT_MIN_LENGTH = 50;
const COMMENT_MAX_LENGTH = 300;
const REVIEW_ERROR_MESSAGE = 'Failed to post review';
const STAR_ICON_SIZE = {
  width: 37,
  height: 33,
} as const;

const RATINGS = [
  { value: '5', id: '5-stars', title: 'perfect' },
  { value: '4', id: '4-stars', title: 'good' },
  { value: '3', id: '3-stars', title: 'not bad' },
  { value: '2', id: '2-stars', title: 'badly' },
  { value: '1', id: '1-star', title: 'terribly' },
] as const;

function CommentForm({ offerId }: CommentFormProps): JSX.Element {
  const dispatch = useDispatch<AppDispatch>();
  const isMountedRef = useIsMounted();
  const [rating, setRating] = useState(EMPTY_VALUE);
  const [comment, setComment] = useState(EMPTY_VALUE);
  const [errorMessage, setErrorMessage] = useState(EMPTY_VALUE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isFormValid = rating !== EMPTY_VALUE
    && comment.length >= COMMENT_MIN_LENGTH
    && comment.length <= COMMENT_MAX_LENGTH;

  const handleRatingChange = (event: ChangeEvent<HTMLInputElement>) => {
    setRating(event.target.value);
  };

  const handleCommentChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setComment(event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isFormValid || isSubmitting) {
      return;
    }

    setErrorMessage(EMPTY_VALUE);
    setIsSubmitting(true);

    dispatch(postReview(offerId, { comment, rating: Number(rating) }))
      .then(() => {
        if (isMountedRef.current) {
          setRating(EMPTY_VALUE);
          setComment(EMPTY_VALUE);
        }
      })
      .catch(() => {
        if (isMountedRef.current) {
          setErrorMessage(REVIEW_ERROR_MESSAGE);
        }
      })
      .finally(() => {
        if (isMountedRef.current) {
          setIsSubmitting(false);
        }
      });
  };

  return (
    <form className="reviews__form form" action="#" method="post" onSubmit={handleSubmit}>
      <label className="reviews__label form__label" htmlFor="review">Your review</label>
      <div className="reviews__rating-form form__rating">
        {RATINGS.map(({ value, id, title }) => (
          <Fragment key={id}>
            <input
              className="form__rating-input visually-hidden"
              name="rating"
              value={value}
              id={id}
              type="radio"
              checked={rating === value}
              disabled={isSubmitting}
              onChange={handleRatingChange}
            />
            <label htmlFor={id} className="reviews__rating-label form__rating-label" title={title}>
              <svg className="form__star-image" width={STAR_ICON_SIZE.width} height={STAR_ICON_SIZE.height}>
                <use xlinkHref={IconHref.Star}></use>
              </svg>
            </label>
          </Fragment>
        ))}
      </div>
      <textarea
        className="reviews__textarea form__textarea"
        id="review"
        name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        value={comment}
        maxLength={COMMENT_MAX_LENGTH}
        disabled={isSubmitting}
        onChange={handleCommentChange}
      >
      </textarea>
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set <span className="reviews__star">rating</span> and describe your stay with at least <b className="reviews__text-amount">{COMMENT_MIN_LENGTH} characters</b>.
        </p>
        {errorMessage && (
          <ErrorMessage message={errorMessage} />
        )}
        <button className="reviews__submit form__submit button" type="submit" disabled={!isFormValid || isSubmitting}>Submit</button>
      </div>
    </form>
  );
}

export default CommentForm;
