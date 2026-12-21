import Review from './review';
import type { Review as ReviewData } from '../../types/review';

type ReviewsListProps = {
  reviews: ReviewData[];
  reviewsCount: number;
};

function ReviewsList({ reviews, reviewsCount }: ReviewsListProps): JSX.Element {
  return (
    <>
      <h2 className="reviews__title">Reviews · <span className="reviews__amount">{reviewsCount}</span></h2>
      <ul className="reviews__list">
        {reviews.map((review) => (
          <Review key={review.id} review={review} />
        ))}
      </ul>
    </>
  );
}

export default ReviewsList;
