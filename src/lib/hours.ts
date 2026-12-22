import { hours, type DayHours } from '../data/restaurant';

export interface OpenStatus {
  isOpen: boolean;
  /** Short label used in headers and pills, e.g. "Open now · until 11:00 pm". */
  label: string;
  todayIndex: number;
  today: DayHours;
}

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/** 12-hour label for minutes from midnight, e.g. 1110 → "6:30 pm". */
export function formatTime(minutes: number): string {
  const normalized = ((minutes % 1440) + 1440) % 1440;
  const hour24 = Math.floor(normalized / 60);
  const minute = normalized % 60;
  const suffix = hour24 >= 12 ? 'pm' : 'am';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(minute).padStart(2, '0')} ${suffix}`;
}

/** e.g. "12:00 pm – 3:30 pm". */
export function formatRange(range: [number, number]): string {
  return `${formatTime(range[0])} – ${formatTime(range[1])}`;
}

/** "HH:MM" (24-hour) → "7:30 pm". */
export function formatSlot(slot: string): string {
  const [h, m] = slot.split(':').map(Number);
  return formatTime(h * 60 + m);
}

export function getDayRangesLabel(day: DayHours): string {
  return day.ranges.map(formatRange).join(' · ');
}

interface ZonedNow {
  dayIndex: number;
  minutes: number;
}

/** Current weekday and minute-of-day in Bengaluru, regardless of the visitor's timezone. */
export function getBengaluruNow(now: Date = new Date()): ZonedNow {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now);
    const get = (type: Intl.DateTimeFormatPartTypes) =>
      parts.find((part) => part.type === type)?.value ?? '';
    const dayIndex = WEEKDAY_INDEX[get('weekday')] ?? now.getDay();
    const hour = Number(get('hour'));
    const minute = Number(get('minute'));
    if (Number.isFinite(hour) && Number.isFinite(minute)) {
      return { dayIndex, minutes: hour * 60 + minute };
    }
  } catch {
    // Fall through to local time if Intl lacks timezone data.
  }
  return { dayIndex: now.getDay(), minutes: now.getHours() * 60 + now.getMinutes() };
}

/** Whether the restaurant is open right now in IST, plus a human-friendly next step. */
export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const { dayIndex, minutes } = getBengaluruNow(now);
  const today = hours[dayIndex];

  for (const [open, close] of today.ranges) {
    if (minutes >= open && minutes < close) {
      return {
        isOpen: true,
        label: `Open now · until ${formatTime(close)}`,
        todayIndex: dayIndex,
        today,
      };
    }
  }

  for (const [open] of today.ranges) {
    if (minutes < open) {
      return {
        isOpen: false,
        label: `Closed · opens at ${formatTime(open)}`,
        todayIndex: dayIndex,
        today,
      };
    }
  }

  // After today's last service: find the next opening within a week.
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextIndex = (dayIndex + offset) % 7;
    const nextDay = hours[nextIndex];
    const nextRange = nextDay.ranges[0];
    if (!nextRange) continue;
    const when = offset === 1 ? 'tomorrow' : nextDay.day;
    return {
      isOpen: false,
      label: `Closed · opens ${when} at ${formatTime(nextRange[0])}`,
      todayIndex: dayIndex,
      today,
    };
  }

  return {
    isOpen: false,
    label: 'Closed · opens soon',
    todayIndex: dayIndex,
    today,
  };
}

/** Local YYYY-MM-DD for a Date, without UTC shifts. */
export function toDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** "2026-12-24" → "Thursday, 24 December 2026". */
export function formatBookingDate(value: string): string {
  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) return value;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
