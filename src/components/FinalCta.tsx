import { ArrowRight, Flame, Phone, WhatsApp } from './Icons';
import { Logo } from './Logo';
import { asset, restaurant } from '../data/restaurant';
import { makeWhatsAppUrl, buildGenericOrderMessage } from '../lib/order';

interface FinalCtaProps {
  onBook: () => void;
}

export function FinalCta({ onBook }: FinalCtaProps) {
  return (
    <section className="section final-cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-panel" data-reveal>
          <Flame className="cta-flame cta-flame--one" width={280} height={280} aria-hidden="true" />
          <Flame className="cta-flame cta-flame--two" width={190} height={190} aria-hidden="true" />
          <div className="cta-panel__content">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" aria-hidden="true" />
              Come hungry
            </p>
            <h2 id="cta-title" className="cta-title">
              Your table is <em>waiting.</em>
            </h2>
            <p className="cta-lead">
              Join us for lunch, dinner or a long Sunday feast. Walk-ins are welcome, though
              weekends fill up quickly — we’d love to save you a seat.
            </p>
            <div className="cta-actions">
              <button type="button" className="btn btn-cream btn-lg" onClick={onBook}>
                Book a table
                <ArrowRight width={18} height={18} />
              </button>
              <a
                className="btn btn-outline-light btn-lg"
                href={makeWhatsAppUrl(buildGenericOrderMessage())}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsApp width={18} height={18} />
                Order on WhatsApp
              </a>
            </div>
            <p className="cta-phone">
              Prefer to talk?{' '}
              <a href={restaurant.phoneHref}>
                <Phone width={15} height={15} />
                {restaurant.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="brand-link" aria-label="Saffron & Ember — back to top">
              <Logo light />
            </a>
            <p>
              A contemporary Indian fire kitchen on Lavelle Road. Seasonal plates, slow flames and
              a dining room built for long evenings.
            </p>
          </div>

          <nav className="footer-col" aria-label="Footer">
            <h3>Explore</h3>
            <a href="#menu">Menu</a>
            <a href="#reviews">Guest reviews</a>
            <a href="#visit">Visit us</a>
            <a href="#top">Back to top</a>
          </nav>

          <div className="footer-col">
            <h3>Visit</h3>
            <p>
              {restaurant.address.line1}
              <br />
              {restaurant.address.line2}
              <br />
              {restaurant.address.city} {restaurant.address.postalCode}
            </p>
            <a href={restaurant.phoneHref}>{restaurant.phoneDisplay}</a>
            <a href={makeWhatsAppUrl(buildGenericOrderMessage())} target="_blank" rel="noreferrer">
              WhatsApp orders &amp; bookings
            </a>
          </div>

          <div className="footer-col">
            <h3>Hours</h3>
            <p>
              Lunch · 12:00 pm – 3:30 pm
              <br />
              Dinner · 6:30 pm – 11:00 pm
              <br />
              Fri &amp; Sat until 11:30 pm
            </p>
            <span className="footer-col__note">Open all week · Times in IST</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {restaurant.name}. All rights reserved.
          </span>
          <span className="footer-bottom__right">
            <a href={asset('credits.html')} target="_blank" rel="noreferrer">
              Photo credits
            </a>
            <span aria-hidden="true">·</span>
            <span>Demo site · Fictional restaurant details</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
