import { reviews } from "@/config/reviews";

export function ReviewCards() {
  return (
    <div className="review-grid">
      {reviews.map((review) => (
        <article className="review-card" key={review.name}>
          <span aria-hidden="true" className="review-quote">
            “
          </span>
          <p>{review.text}</p>
          <div className="review-card-footer">
            <span>{review.name}</span>
            {review.isPlaceholder && (
              <span className="sample-review-tag">Sample review</span>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
