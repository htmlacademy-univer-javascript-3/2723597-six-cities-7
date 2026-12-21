import type { Review as ReviewData } from '../../types/review';
import { REVIEW_DATE_LOCALE, ReviewDateFormat } from '../../constants';
import { getRatingWidth } from '../../utils';

type ReviewProps = {
  review: ReviewData;
};

const REVIEW_AVATAR_SIZE = 54;

function Review({ review }: ReviewProps): JSX.Element {
  const { user, rating, comment, date } = review;
  const ratingWidth = getRatingWidth(rating);
  const formattedDate = new Date(date).toLocaleDateString(REVIEW_DATE_LOCALE, {
    month: ReviewDateFormat.Month,
    year: ReviewDateFormat.Year,
  });

  return (
    <li className="reviews__item">
      <div className="reviews__user user">
        <div className="reviews__avatar-wrapper user__avatar-wrapper">
          <img className="reviews__avatar user__avatar" src={user.avatarUrl} width={REVIEW_AVATAR_SIZE} height={REVIEW_AVATAR_SIZE} alt="Reviews avatar" />
        </div>
        <span className="reviews__user-name">
          {user.name}
        </span>
      </div>
      <div className="reviews__info">
        <div className="reviews__rating rating">
          <div className="reviews__stars rating__stars">
            <span style={{ width: ratingWidth }}></span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <p className="reviews__text">
          {comment}
        </p>
        <time className="reviews__time" dateTime={date}>{formattedDate}</time>
      </div>
    </li>
  );
}

export default Review;
