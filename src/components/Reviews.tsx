import type { CSSProperties } from 'react';
import { Check } from './Icons';
import { Stars } from './Stars';
import { ratingSummary, reviews } from '../data/restaurant';

export function Reviews() {
  return (
    <section className="section reviews-section" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="reviews-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Guest stories
            </p>
            <h2 id="reviews-title" className="section-title">
              Loved by Bengaluru,<br />
              <em>one plate at a time.</em>
            </h2>
          </div>
          <div className="rating-card">
            <div className="rating-card__score">
              <strong>{ratingSummary.average}</strong>
              <span>/ 5</span>
            </div>
            <div className="rating-card__body">
              <Stars rating={5} />
              <p>
                {ratingSummary.count} {ratingSummary.source}
              </p>
              <span className="rating-card__note">{ratingSummary.recommend}</span>
            </div>
          </div>
        </div>

        <div className="review-grid">
          {reviews.map((review, index) => (
            <article
              key={review.id}
              className={`review-card ${index === 1 ? 'review-card--featured' : ''}`}
              data-reveal
              style={{ '--delay': `${index * 90}ms` } as CSSProperties}
            >
              <div className="review-card__top">
                <Stars rating={review.rating} />
                <span className="review-card__mark" aria-hidden="true">
                  “
                </span>
              </div>
              <blockquote>
                <p>{review.quote}</p>
              </blockquote>
              <footer className="review-card__footer">
                <span className="avatar" aria-hidden="true">
                  {review.initials}
                </span>
                <span className="reviewer">
                  <strong>{review.name}</strong>
                  <span>{review.meta}</span>
                </span>
                <span className="verified">
                  <Check width={13} height={13} />
                  Verified diner
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
