import { ArrowUpRight, Clock, MapPin, Phone } from './Icons';
import { asset, hours, hoursNote, restaurant } from '../data/restaurant';
import {
  formatRange,
  getDayRangesLabel,
  type OpenStatus,
} from '../lib/hours';

interface VisitProps {
  status: OpenStatus;
}

export function Visit({ status }: VisitProps) {
  const { address } = restaurant;

  return (
    <section className="section visit-section" id="visit" aria-labelledby="visit-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Visit us
            </p>
            <h2 id="visit-title" className="section-title">
              A table waiting on <em>Lavelle Road.</em>
            </h2>
          </div>
          <p className="section-lead">
            Tucked between the old bargains and the new bakeries of Lavelle Road, our dining room
            is open for long lunches, slow dinners and everything worth celebrating.
          </p>
        </div>

        <div className="visit-grid">
          <div className="visit-visual" data-reveal>
            <img
              src={asset('images/interior.webp')}
              alt="Warm dining room at Saffron & Ember with terracotta seating, wooden tables and copper lamps"
              width={960}
              height={1200}
              loading="lazy"
              decoding="async"
            />
            <div className="visit-address">
              <span className="visit-address__icon" aria-hidden="true">
                <MapPin width={20} height={20} />
              </span>
              <div>
                <span className="visit-address__label">Find us</span>
                <strong>{address.line1}</strong>
                <span>
                  {address.line2}, {address.city}, {address.region} {address.postalCode}
                </span>
              </div>
            </div>
          </div>

          <div className="visit-info" data-reveal>
            <div className="visit-status">
              <span className={`status-pill ${status.isOpen ? 'is-open' : 'is-closed'}`}>
                <span className="status-dot" aria-hidden="true" />
                {status.label}
              </span>
              <span className="visit-status__today">
                Today · {getDayRangesLabel(status.today)}
              </span>
            </div>

            <div className="hours-card">
              <div className="hours-card__head">
                <h3>
                  <Clock width={18} height={18} />
                  Opening hours
                </h3>
                <span>All times IST</span>
              </div>
              <table className="hours-table">
                <caption className="sr-only">Opening hours by day</caption>
                <thead>
                  <tr>
                    <th scope="col">Day</th>
                    <th scope="col">Lunch</th>
                    <th scope="col">Dinner</th>
                  </tr>
                </thead>
                <tbody>
                  {hours.map((day, index) => {
                    const isToday = index === status.todayIndex;
                    return (
                      <tr key={day.day} className={isToday ? 'is-today' : ''}>
                        <th scope="row">
                          {day.short}
                          <span className="hours-table__full"> {day.day}</span>
                          {isToday && <span className="today-tag">Today</span>}
                        </th>
                        <td>{day.ranges[0] ? formatRange(day.ranges[0]) : '—'}</td>
                        <td>{day.ranges[1] ? formatRange(day.ranges[1]) : '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="hours-note">{hoursNote}</p>
            </div>

            <div className="visit-actions">
              <a
                className="contact-tile contact-tile--accent"
                href={restaurant.mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-tile__icon" aria-hidden="true">
                  <MapPin width={19} height={19} />
                </span>
                <span className="contact-tile__text">
                  <span>Directions</span>
                  <strong>Open in Google Maps</strong>
                </span>
                <ArrowUpRight width={18} height={18} className="contact-tile__arrow" />
              </a>
              <a className="contact-tile" href={restaurant.phoneHref}>
                <span className="contact-tile__icon" aria-hidden="true">
                  <Phone width={19} height={19} />
                </span>
                <span className="contact-tile__text">
                  <span>Call us</span>
                  <strong>{restaurant.phoneDisplay}</strong>
                </span>
                <ArrowUpRight width={18} height={18} className="contact-tile__arrow" />
              </a>
            </div>

            <p className="visit-private">
              <strong>Private dining</strong>
              {restaurant.privateDining}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
