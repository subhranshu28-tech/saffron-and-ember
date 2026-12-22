/**
 * Everything a restaurant owner needs to edit lives in this file:
 * contact details, address, hours, menu items, reviews and image paths.
 *
 * This demo uses a fictional restaurant. Swap these values for your own.
 */

export type CategoryId = 'small-plates' | 'mains' | 'desserts-sips';

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<CategoryId, 'all'>;
  image: string;
  imageAlt: string;
  tag: string;
  serves?: string;
}

export interface Review {
  id: string;
  quote: string;
  name: string;
  meta: string;
  initials: string;
  rating: number;
}

export interface DayHours {
  day: string;
  short: string;
  /** Opening ranges as [openMinutes, closeMinutes] from midnight. */
  ranges: Array<[number, number]>;
}

export const restaurant = {
  name: 'Saffron & Ember',
  shortName: 'Saffron & Ember',
  cuisine: 'Contemporary Indian fire kitchen',
  city: 'Bengaluru',
  established: '2018',
  tagline: 'Indian soul, cooked over fire.',
  description:
    'Seasonal Indian plates, slow flames and a dining room built for long evenings. Come hungry; leave planning your next visit.',
  phoneDisplay: '+91 80 4718 2200',
  phoneHref: 'tel:+918047182200',
  whatsappNumber: '918047182200',
  address: {
    line1: '14 Lavelle Road',
    line2: 'Ashok Nagar',
    city: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560001',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=14+Lavelle+Road+Ashok+Nagar+Bengaluru+560001',
  mapsEmbedLabel: 'Open in Google Maps',
  instagram: null,
  tastingMenu: 'Seven-course chef’s tasting menu · ₹2,400 per guest',
  privateDining: 'Our mezzanine seats up to 24 guests for private dinners and celebrations.',
};

export const addressOneLine = `${restaurant.address.line1}, ${restaurant.address.line2}, ${restaurant.address.city} ${restaurant.address.postalCode}`;

/**
 * 0 = Sunday … 6 = Saturday. Times are minutes from midnight in IST.
 * Change these ranges and every "open now" label on the site updates.
 */
export const hours: DayHours[] = [
  { day: 'Sunday', short: 'Sun', ranges: [[720, 930], [1110, 1290]] },
  { day: 'Monday', short: 'Mon', ranges: [[720, 930], [1110, 1380]] },
  { day: 'Tuesday', short: 'Tue', ranges: [[720, 930], [1110, 1380]] },
  { day: 'Wednesday', short: 'Wed', ranges: [[720, 930], [1110, 1380]] },
  { day: 'Thursday', short: 'Thu', ranges: [[720, 930], [1110, 1380]] },
  { day: 'Friday', short: 'Fri', ranges: [[720, 930], [1110, 1410]] },
  { day: 'Saturday', short: 'Sat', ranges: [[720, 930], [1110, 1410]] },
];

export const hoursNote = 'Kitchen takes last orders 30 minutes before closing.';

export const categories: Array<{ id: 'all' | CategoryId; label: string }> = [
  { id: 'all', label: 'All dishes' },
  { id: 'small-plates', label: 'Small plates' },
  { id: 'mains', label: 'Mains' },
  { id: 'desserts-sips', label: 'Desserts & sips' },
];

export const dishes: Dish[] = [
  {
    id: 'patiala-samosas',
    name: 'Patiala Samosas',
    description: 'Hand-crimped potato & pea samosas, smoked tomato chutney and burnt lime.',
    price: 345,
    category: 'small-plates',
    image: 'images/samosa.webp',
    imageAlt: 'Golden samosas with green chilli and smoked tomato chutney',
    tag: 'Crispy & golden',
    serves: 'Serves 2',
  },
  {
    id: 'smoked-butter-chicken',
    name: 'Smoked Butter Chicken',
    description: 'Tandoor-charred chicken, 12-hour tomato makhani, burnt butter and fenugreek.',
    price: 645,
    category: 'mains',
    image: 'images/butter-chicken.webp',
    imageAlt: 'Smoked butter chicken in a rich tomato makhani sauce',
    tag: 'Chef’s signature',
    serves: 'Serves 2',
  },
  {
    id: 'saffron-lamb-biryani',
    name: 'Saffron Lamb Biryani',
    description: 'Dum-cooked basmati, slow-braised lamb, Kashmiri saffron and mint raita.',
    price: 725,
    category: 'mains',
    image: 'images/biryani.webp',
    imageAlt: 'Saffron lamb biryani with fried onions, mint and rose petals',
    tag: 'Slow-cooked',
    serves: 'Serves 1–2',
  },
  {
    id: 'burnt-garlic-dal',
    name: 'Burnt Garlic Dal',
    description: '48-hour black lentils, ghee tempering, golden garlic and red chilli.',
    price: 395,
    category: 'mains',
    image: 'images/dal.webp',
    imageAlt: 'Slow-cooked black dal finished with burnt garlic tempering',
    tag: 'Vegetarian',
    serves: 'Serves 2',
  },
  {
    id: 'jaggery-caramel-kulfi',
    name: 'Jaggery Caramel Kulfi',
    description: 'Slow-churned malai kulfi, jaggery caramel, sesame praline and crisp tuile.',
    price: 325,
    category: 'desserts-sips',
    image: 'images/kulfi.webp',
    imageAlt: 'Malai kulfi with jaggery caramel, sesame praline and a crisp tuile',
    tag: 'House dessert',
    serves: 'Serves 1',
  },
  {
    id: 'smoked-kokum-spritz',
    name: 'Smoked Kokum Spritz',
    description: 'Kokum, clarified citrus, basil and soda, finished with hickory smoke.',
    price: 295,
    category: 'desserts-sips',
    image: 'images/spritz.webp',
    imageAlt: 'A dark smoked kokum cocktail with dried citrus and rosemary',
    tag: 'Zero-proof available',
    serves: '1 glass',
  },
];

export const reviews: Review[] = [
  {
    id: 'ananya',
    quote:
      'The butter chicken arrived under a cloud of smoke and disappeared in minutes. Easily the most memorable dinner we’ve had in Bengaluru this year.',
    name: 'Ananya Rao',
    meta: 'Anniversary dinner',
    initials: 'AR',
    rating: 5,
  },
  {
    id: 'karan',
    quote:
      'I don’t usually order broccoli at a restaurant. I’ve now ordered it three visits in a row. The room is gorgeous, the service warm, and the kokum spritz is brilliant.',
    name: 'Karan Mehta',
    meta: 'Dinner with friends',
    initials: 'KM',
    rating: 5,
  },
  {
    id: 'meera',
    quote:
      'We booked for my mother’s birthday and they remembered her name, her favourite dessert, everything. The lamb biryani is the real deal.',
    name: 'Meera Iyer',
    meta: 'Family celebration',
    initials: 'MI',
    rating: 5,
  },
];

export const ratingSummary = {
  average: '4.9',
  count: '1,200+',
  source: 'guest reviews across Google & Zomato',
  recommend: '96% of guests would recommend us',
};

export const assuranceItems = [
  'Tandoor fired fresh, every service',
  'Seasonal Indian produce, sourced weekly',
  'Lunch, dinner & private dining',
  'Veg, vegan & gluten-free options',
];

/** 24-hour slot values used by the reservation form. */
export const bookingSlots: string[] = (() => {
  const slots: string[] = [];
  const pushRange = (start: number, end: number) => {
    for (let m = start; m <= end; m += 30) {
      slots.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
    }
  };
  pushRange(720, 900); // lunch: 12:00 pm – 3:00 pm
  pushRange(1110, 1350); // dinner: 6:30 pm – 10:30 pm
  return slots;
})();

export const occasionOptions = ['Dinner', 'Lunch', 'Birthday', 'Anniversary', 'Business meal', 'Other'];

export const maxGuests = 10;

/** Prefix a public asset path with Vite's configured base URL. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const inr = (value: number) => `₹${value.toLocaleString('en-IN')}`;
