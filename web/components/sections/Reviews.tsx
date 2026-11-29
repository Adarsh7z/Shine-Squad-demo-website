/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight } from 'lucide-react';
import { links } from '@/lib/site';
import type { Review, ReviewData } from '@/lib/reviews';
import { GoogleG, Star } from '../Icons';

/**
 * The Google rating, linked to the listing, and three real reviews as written,
 * each opening that exact review on Google Maps.
 */
export default function Reviews({ data }: { data: ReviewData }) {
  const picked: Review[] = data.reviews.slice(0, 3);
  const rating = data.rating.toFixed(1);
  return (
    <section className="reviews sec" id="reviews" aria-labelledby="reviews-h">
      <div className="wrap">
        <header className="sec-head sec-head--row">
          <div className="sec-head__text">
            <h2 className="h2" id="reviews-h" data-lines>
              Rated {rating} by {data.count} drivers on Google
            </h2>
            <p className="lede">Every review below opens on Google Maps, exactly as the customer wrote it.</p>
          </div>
          <a className="rating" href={links.reviews} target="_blank" rel="noopener noreferrer" data-track="click_review">
            <span className="rating__g" aria-hidden="true">
              <GoogleG />
            </span>
            <span className="rating__score">
              {rating}
              <span className="stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} />
                ))}
              </span>
            </span>
            <span className="rating__link">
              Read all {data.count} reviews <ArrowUpRight aria-hidden="true" />
            </span>
            <span className="sr-only">(opens Google Maps)</span>
          </a>
        </header>
        <ul className="reviews__grid">
          {picked.map((r) => (
            <li key={r.id} style={{ display: 'grid' }}>
              <a className="review" href={r.url} target="_blank" rel="noopener noreferrer" data-track="click_review">
                <span className="review__top">
                  <span className="stars" role="img" aria-label={`${r.rating} out of 5 stars`}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} />
                    ))}
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </span>
                <span className="review__text">&ldquo;{r.text.replace(/\s+/g, ' ').trim()}&rdquo;</span>
                <span className="review__who">
                  {r.avatar ? <img src={r.avatar} alt="" width={40} height={40} loading="lazy" referrerPolicy="no-referrer" /> : null}
                  <span>
                    <span className="review__name">{r.author}</span>
                    <span className="review__meta">
                      {r.meta ? `${r.meta} · ` : ''}
                      {r.relativeTime}
                    </span>
                  </span>
                </span>
                <span className="sr-only">(opens this review on Google Maps)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
