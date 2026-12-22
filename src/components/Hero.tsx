import { ArrowDown, ArrowRight, Flame } from './Icons';
import { Stars } from './Stars';
import { asset, assuranceItems, inr, ratingSummary, restaurant } from '../data/restaurant';
import type { OpenStatus } from '../lib/hours';

interface HeroProps {
  status: OpenStatus;
  onBook: () => void;
}

export function Hero({ status, onBook }: HeroProps) {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            {restaurant.cuisine} · Lavelle Road, {restaurant.city}
          </p>
          <h1 className="hero-title">
            Indian soul,
            <br />
            <em>cooked over fire.</em>
          </h1>
          <p className="hero-lead">{restaurant.description}</p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={onBook}>
              Reserve a table
              <ArrowRight width={18} height={18} />
            </button>
            <a href="#menu" className="btn btn-ghost btn-lg">
              Explore the menu
              <ArrowDown width={17} height={17} />
            </a>
          </div>

          <div className="hero-meta">
            <span className={`status-pill ${status.isOpen ? 'is-open' : 'is-closed'}`}>
              <span className="status-dot" aria-hidden="true" />
              {status.label}
            </span>
            <span className="hero-meta__divider" aria-hidden="true" />
            <span className="hero-rating">
              <Stars rating={5} />
              <strong>{ratingSummary.average}</strong>
              <span>from {ratingSummary.count} guests</span>
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrap">
            <img
              className="hero-image"
              src={asset('images/hero.webp')}
              alt="An Indian feast of rich curries, steamed rice and chilled drinks on a warm wooden table"
              width={1200}
              height={1500}
              fetchPriority="high"
            />
            <div className="hero-card">
              <div>
                <span className="hero-card__label">Chef’s signature</span>
                <strong>Smoked Butter Chicken</strong>
              </div>
              <span className="hero-card__price">{inr(645)}</span>
            </div>
          </div>

          <div className="hero-stamp" aria-hidden="true">
            <svg viewBox="0 0 132 132">
              <defs>
                <path id="stamp-circle" d="M66,66 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
              </defs>
              <circle cx="66" cy="66" r="64" fill="var(--surface)" />
              <circle cx="66" cy="66" r="58" fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="2 4" />
              <text className="hero-stamp__text">
                <textPath href="#stamp-circle" startOffset="0%">
                  TANDOOR FIRED DAILY · SINCE {restaurant.established} ·
                </textPath>
              </text>
              <Flame x={54} y={50} width={24} height={24} style={{ color: 'var(--accent)' }} />
            </svg>
          </div>
        </div>
      </div>

      <div className="container">
        <ul className="assurance" aria-label="Why guests love Saffron & Ember">
          {assuranceItems.map((item) => (
            <li key={item}>
              <span className="assurance__icon" aria-hidden="true">
                <Flame width={15} height={15} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
