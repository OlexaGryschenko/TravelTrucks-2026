import { FaStar } from 'react-icons/fa6';
import { ReviewItem } from '@/types/camper';
import css from './ReviewsList.module.css';

interface ReviewsListProps {
  reviews: ReviewItem[];
}

export default function ReviewsList({ reviews }: ReviewsListProps) {
  return (
    <div className={css.wrapper}>
      <h2 className={css.heading}>Reviews</h2>

      {reviews.length === 0 ? (
        <p className={css.empty}>No reviews yet.</p>
      ) : (
        <ul className={css.list}>
          {reviews.map((review, index) => {
            const initial = review.reviewer_name.charAt(0).toUpperCase();

            return (
              <li
                key={`${review.reviewer_name}-${index}`}
                className={css.reviewCard}
              >
                <div className={css.header}>
                  <div className={css.avatar} aria-hidden="true">
                    {initial}
                  </div>
                  <div>
                    <p className={css.name}>{review.reviewer_name}</p>
                    <div
                      className={css.stars}
                      aria-label={`Rating ${review.reviewer_rating} out of 5`}
                    >
                      {Array.from({ length: 5 }, (_, starIdx) => (
                        <FaStar
                          key={starIdx}
                          size={16}
                          color={
                            starIdx < review.reviewer_rating
                              ? '#FFC531'
                              : '#F2F4F7'
                          }
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <p className={css.comment}>{review.comment}</p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}