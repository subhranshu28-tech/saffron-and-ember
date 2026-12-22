import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Close, Phone, WhatsApp } from './Icons';
import {
  bookingSlots,
  maxGuests,
  occasionOptions,
  restaurant,
} from '../data/restaurant';
import {
  formatBookingDate,
  formatSlot,
  toDateInputValue,
} from '../lib/hours';
import {
  buildBookingMessage,
  makeWhatsAppUrl,
  validateBooking,
  type BookingRequest,
} from '../lib/order';
import { useModal } from '../lib/useModal';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

type FieldErrors = Partial<Record<keyof BookingRequest, string>>;

function initialForm(): BookingRequest {
  return {
    name: '',
    phone: '',
    date: toDateInputValue(new Date()),
    time: '19:30',
    guests: '2',
    occasion: 'Dinner',
    notes: '',
  };
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const waRef = useRef<HTMLAnchorElement>(null);
  const [form, setForm] = useState<BookingRequest>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const todayValue = useMemo(() => toDateInputValue(new Date()), []);

  useModal(open, onClose, dialogRef);

  // Reset the form each time the dialog is opened.
  useEffect(() => {
    if (!open) return;
    setForm(initialForm());
    setErrors({});
    setSubmitted(false);
  }, [open]);

  // Move focus into the dialog once it is visible.
  useEffect(() => {
    if (!open) return;
    if (submitted) {
      waRef.current?.focus();
    } else {
      nameRef.current?.focus();
    }
  }, [open, submitted]);

  if (!open) return null;

  const update = <K extends keyof BookingRequest>(key: K, value: BookingRequest[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateBooking(form, todayValue);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`booking-${firstKey}`)?.focus();
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const firstName = form.name.trim().split(/\s+/)[0] || 'there';
  const message = buildBookingMessage(form);
  const whatsappUrl = makeWhatsAppUrl(message);

  return (
    <div
      className="modal-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal-panel booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >
        <button type="button" className="icon-btn modal-close" onClick={onClose} aria-label="Close booking form">
          <Close width={20} height={20} />
        </button>

        {submitted ? (
          <div className="booking-success">
            <span className="success-icon" aria-hidden="true">
              <Check width={28} height={28} />
            </span>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              One last step
            </p>
            <h2 id="booking-title" className="modal-title">
              Your table request is ready, {firstName}.
            </h2>
            <p className="modal-lead">
              Send it to us on WhatsApp and our team will confirm your table during opening hours.
            </p>

            <dl className="booking-summary">
              <div>
                <dt>Date</dt>
                <dd>{formatBookingDate(form.date)}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{formatSlot(form.time)}</dd>
              </div>
              <div>
                <dt>Guests</dt>
                <dd>
                  {form.guests} {form.guests === '1' ? 'guest' : 'guests'}
                </dd>
              </div>
              <div>
                <dt>Occasion</dt>
                <dd>{form.occasion}</dd>
              </div>
              <div>
                <dt>Name</dt>
                <dd>{form.name.trim()}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{form.phone.trim()}</dd>
              </div>
              {form.notes.trim() && (
                <div className="booking-summary__wide">
                  <dt>Notes</dt>
                  <dd>{form.notes.trim()}</dd>
                </div>
              )}
            </dl>

            <a
              ref={waRef}
              className="btn btn-primary btn-lg btn-block"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsApp width={19} height={19} />
              Send request on WhatsApp
            </a>
            <div className="success-secondary">
              <button type="button" className="btn btn-outline" onClick={() => setSubmitted(false)}>
                Edit details
              </button>
              <a className="btn btn-ghost" href={restaurant.phoneHref}>
                <Phone width={16} height={16} />
                Call instead
              </a>
            </div>
            <p className="modal-fineprint">
              No payment is taken online. Your table is confirmed once we reply.
            </p>
          </div>
        ) : (
          <>
            <div className="modal-head">
              <p className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                Reservations
              </p>
              <h2 id="booking-title" className="modal-title">
                Book a table
              </h2>
              <p className="modal-lead">
                Tell us when you’d like to join us. We’ll prepare a WhatsApp message for you to
                send — no account and no payment needed.
              </p>
            </div>

            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className={`field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="booking-name">Your name</label>
                  <input
                    ref={nameRef}
                    id="booking-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Ananya Rao"
                    value={form.name}
                    onChange={(event) => update('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  />
                  {errors.name && (
                    <span className="field-error" id="booking-name-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                  <label htmlFor="booking-phone">Phone / WhatsApp</label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 98450 12345"
                    value={form.phone}
                    onChange={(event) => update('phone', event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  />
                  {errors.phone && (
                    <span className="field-error" id="booking-phone-error" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className={`field ${errors.date ? 'has-error' : ''}`}>
                  <label htmlFor="booking-date">Date</label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    min={todayValue}
                    value={form.date}
                    onChange={(event) => update('date', event.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? 'booking-date-error' : undefined}
                  />
                  {errors.date && (
                    <span className="field-error" id="booking-date-error" role="alert">
                      {errors.date}
                    </span>
                  )}
                </div>

                <div className={`field ${errors.time ? 'has-error' : ''}`}>
                  <label htmlFor="booking-time">Time</label>
                  <select
                    id="booking-time"
                    name="time"
                    value={form.time}
                    onChange={(event) => update('time', event.target.value)}
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={errors.time ? 'booking-time-error' : undefined}
                  >
                    {bookingSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {formatSlot(slot)}
                      </option>
                    ))}
                  </select>
                  {errors.time && (
                    <span className="field-error" id="booking-time-error" role="alert">
                      {errors.time}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className={`field ${errors.guests ? 'has-error' : ''}`}>
                  <label htmlFor="booking-guests">Guests</label>
                  <select
                    id="booking-guests"
                    name="guests"
                    value={form.guests}
                    onChange={(event) => update('guests', event.target.value)}
                    aria-invalid={Boolean(errors.guests)}
                    aria-describedby={errors.guests ? 'booking-guests-error' : undefined}
                  >
                    {Array.from({ length: maxGuests }, (_, index) => index + 1).map((count) => (
                      <option key={count} value={String(count)}>
                        {count} {count === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                  {errors.guests && (
                    <span className="field-error" id="booking-guests-error" role="alert">
                      {errors.guests}
                    </span>
                  )}
                </div>

                <div className={`field ${errors.occasion ? 'has-error' : ''}`}>
                  <label htmlFor="booking-occasion">Occasion</label>
                  <select
                    id="booking-occasion"
                    name="occasion"
                    value={form.occasion}
                    onChange={(event) => update('occasion', event.target.value)}
                  >
                    {occasionOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={`field ${errors.notes ? 'has-error' : ''}`}>
                <label htmlFor="booking-notes">
                  Anything we should know? <span className="field-optional">Optional</span>
                </label>
                <textarea
                  id="booking-notes"
                  name="notes"
                  rows={2}
                  maxLength={300}
                  placeholder="Allergies, a high chair, a quiet corner…"
                  value={form.notes}
                  onChange={(event) => update('notes', event.target.value)}
                  aria-invalid={Boolean(errors.notes)}
                  aria-describedby={errors.notes ? 'booking-notes-error' : undefined}
                />
                {errors.notes && (
                  <span className="field-error" id="booking-notes-error" role="alert">
                    {errors.notes}
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                Prepare booking request
                <ArrowRight width={18} height={18} />
              </button>
              <p className="modal-fineprint">
                For parties larger than {maxGuests}, call us at{' '}
                <a href={restaurant.phoneHref}>{restaurant.phoneDisplay}</a> and we’ll arrange
                private dining.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
