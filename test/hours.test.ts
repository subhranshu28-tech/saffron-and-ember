import { describe, expect, it } from 'vitest';
import {
  formatBookingDate,
  formatRange,
  formatSlot,
  formatTime,
  getBengaluruNow,
  getOpenStatus,
  toDateInputValue,
} from '../src/lib/hours';

describe('hours helpers', () => {
  it('formats 24-hour minutes and slots in 12-hour time', () => {
    expect(formatTime(720)).toBe('12:00 pm');
    expect(formatTime(930)).toBe('3:30 pm');
    expect(formatTime(1110)).toBe('6:30 pm');
    expect(formatTime(1410)).toBe('11:30 pm');
    expect(formatRange([720, 930])).toBe('12:00 pm – 3:30 pm');
    expect(formatSlot('19:30')).toBe('7:30 pm');
  });

  it('computes weekday and minutes in Bengaluru time', () => {
    const now = getBengaluruNow(new Date('2026-12-22T18:30:00Z')); // Tue 00:00 IST next day
    expect(now.dayIndex).toBe(3); // Wednesday
    expect(now.minutes).toBe(0);
  });

  it('reports open during lunch and dinner services', () => {
    const lunch = getOpenStatus(new Date('2026-12-22T08:30:00Z')); // Tue 2:00 pm IST
    expect(lunch.isOpen).toBe(true);
    expect(lunch.label).toBe('Open now · until 3:30 pm');

    const dinner = getOpenStatus(new Date('2026-12-22T16:45:00Z')); // Tue 10:15 pm IST
    expect(dinner.isOpen).toBe(true);
    expect(dinner.label).toBe('Open now · until 11:00 pm');
  });

  it('reports the next opening when closed', () => {
    const beforeLunch = getOpenStatus(new Date('2026-12-22T04:30:00Z')); // Tue 10:00 am IST
    expect(beforeLunch.isOpen).toBe(false);
    expect(beforeLunch.label).toBe('Closed · opens at 12:00 pm');

    const afterDinner = getOpenStatus(new Date('2026-12-22T18:15:00Z')); // Tue 11:45 pm IST
    expect(afterDinner.isOpen).toBe(false);
    expect(afterDinner.label).toBe('Closed · opens tomorrow at 12:00 pm');
  });

  it('formats booking dates without timezone shifting', () => {
    expect(toDateInputValue(new Date(2026, 11, 24))).toBe('2026-12-24');
    expect(formatBookingDate('2026-12-24')).toBe('Thursday, 24 December 2026');
  });
});
