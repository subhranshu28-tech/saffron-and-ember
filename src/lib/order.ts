import { dishes, inr, restaurant } from '../data/restaurant';
import { formatBookingDate, formatSlot } from './hours';

export type Cart = Record<string, number>;
export type Fulfilment = 'pickup' | 'delivery';

export const DELIVERY_FEE = 60;
export const DELIVERY_AREA = 'Within 6 km of Lavelle Road';

export interface BookingRequest {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  notes: string;
}

export function makeWhatsAppUrl(message: string): string {
  return `https://wa.me/${restaurant.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildBookingMessage(request: BookingRequest): string {
  const lines = [
    `Hello ${restaurant.name}, I’d like to request a table.`,
    '',
    `Name: ${request.name.trim()}`,
    `Phone: ${request.phone.trim()}`,
    `Date: ${formatBookingDate(request.date)}`,
    `Time: ${formatSlot(request.time)}`,
    `Guests: ${request.guests}`,
    `Occasion: ${request.occasion}`,
  ];
  if (request.notes.trim()) lines.push(`Notes: ${request.notes.trim()}`);
  lines.push('', 'Please confirm if this table is available. Thank you!');
  return lines.join('\n');
}

export function buildGenericOrderMessage(): string {
  return `Hello ${restaurant.name}, I’d like to place an order. Could you share today’s availability and delivery/pickup details?`;
}

export function cartCount(cart: Cart): number {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

export function cartLines(cart: Cart) {
  return dishes
    .filter((dish) => (cart[dish.id] ?? 0) > 0)
    .map((dish) => ({ dish, qty: cart[dish.id] }));
}

export function cartSubtotal(cart: Cart): number {
  return cartLines(cart).reduce((sum, line) => sum + line.dish.price * line.qty, 0);
}

export function cartTotal(cart: Cart, fulfilment: Fulfilment): number {
  return cartSubtotal(cart) + (fulfilment === 'delivery' ? DELIVERY_FEE : 0);
}

export function buildOrderMessage(cart: Cart, fulfilment: Fulfilment): string {
  const lines = [`Hello ${restaurant.name}, I’d like to place an order for ${fulfilment}.`, ''];
  for (const { dish, qty } of cartLines(cart)) {
    lines.push(`${qty} × ${dish.name} — ${inr(dish.price * qty)}`);
  }
  lines.push('', `Subtotal: ${inr(cartSubtotal(cart))}`);
  if (fulfilment === 'delivery') lines.push(`Delivery (${DELIVERY_AREA}): ${inr(DELIVERY_FEE)}`);
  lines.push(`Total: ${inr(cartTotal(cart, fulfilment))}`, '', 'Please confirm my order and payment details. Thank you!');
  return lines.join('\n');
}

/** Validates the booking form. Returns a map of field → message. */
export function validateBooking(request: BookingRequest, todayValue: string): Partial<Record<keyof BookingRequest, string>> {
  const errors: Partial<Record<keyof BookingRequest, string>> = {};
  if (request.name.trim().length < 2) errors.name = 'Please tell us who the table is for.';
  const digits = request.phone.replace(/[\s\-().]/g, '');
  if (!/^\+?\d{10,15}$/.test(digits)) errors.phone = 'Enter a valid phone number, e.g. +91 98450 12345.';
  if (!request.date) errors.date = 'Choose a date.';
  else if (request.date < todayValue) errors.date = 'Please choose today or a future date.';
  if (!request.time) errors.time = 'Choose a time.';
  if (!request.guests) errors.guests = 'Choose the number of guests.';
  if (request.notes.length > 300) errors.notes = 'Please keep notes under 300 characters.';
  return errors;
}
