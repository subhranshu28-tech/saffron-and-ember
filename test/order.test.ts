import { describe, expect, it } from 'vitest';
import {
  buildBookingMessage,
  buildGenericOrderMessage,
  buildOrderMessage,
  cartCount,
  cartSubtotal,
  cartTotal,
  makeWhatsAppUrl,
  validateBooking,
  type BookingRequest,
} from '../src/lib/order';

const validRequest: BookingRequest = {
  name: 'Ananya Rao',
  phone: '+91 98450 12345',
  date: '2026-12-24',
  time: '19:30',
  guests: '4',
  occasion: 'Anniversary',
  notes: 'Window table if possible',
};

describe('order and booking helpers', () => {
  it('calculates counts, subtotal and delivery total', () => {
    const cart = { 'smoked-butter-chicken': 2, 'patiala-samosas': 1 };
    expect(cartCount(cart)).toBe(3);
    expect(cartSubtotal(cart)).toBe(645 * 2 + 345);
    expect(cartTotal(cart, 'pickup')).toBe(1635);
    expect(cartTotal(cart, 'delivery')).toBe(1695);
  });

  it('builds a readable WhatsApp order message', () => {
    const message = buildOrderMessage({ 'smoked-butter-chicken': 1 }, 'delivery');
    expect(message).toContain('1 × Smoked Butter Chicken — ₹645');
    expect(message).toContain('Delivery (Within 6 km of Lavelle Road): ₹60');
    expect(message).toContain('Total: ₹705');
    expect(makeWhatsAppUrl(message)).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(buildGenericOrderMessage()).toContain('Saffron & Ember');
  });

  it('builds a readable WhatsApp booking message', () => {
    const message = buildBookingMessage(validRequest);
    expect(message).toContain('Name: Ananya Rao');
    expect(message).toContain('Date: Thursday, 24 December 2026');
    expect(message).toContain('Time: 7:30 pm');
    expect(message).toContain('Notes: Window table if possible');
  });

  it('validates required booking fields', () => {
    expect(validateBooking(validRequest, '2026-12-22')).toEqual({});
    const errors = validateBooking(
      { ...validRequest, name: '', phone: '123', date: '2026-12-20' },
      '2026-12-22',
    );
    expect(errors.name).toBeTruthy();
    expect(errors.phone).toBeTruthy();
    expect(errors.date).toBe('Please choose today or a future date.');
  });
});
