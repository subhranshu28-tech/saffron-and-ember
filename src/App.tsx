import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Reviews } from './components/Reviews';
import { Visit } from './components/Visit';
import { FinalCta, Footer } from './components/FinalCta';
import { BookingModal } from './components/BookingModal';
import { OrderDrawer } from './components/OrderDrawer';
import { dishes } from './data/restaurant';
import { cartCount, type Cart } from './lib/order';
import { getOpenStatus } from './lib/hours';
import { useReveal } from './hooks/useReveal';

const CART_KEY = 'saffron-ember.cart.v1';
const validDishIds = new Set(dishes.map((dish) => dish.id));

function loadCart(): Cart {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const cart: Cart = {};
    for (const [id, qty] of Object.entries(parsed as Record<string, unknown>)) {
      if (validDishIds.has(id) && typeof qty === 'number' && Number.isInteger(qty) && qty > 0 && qty <= 20) {
        cart[id] = qty;
      }
    }
    return cart;
  } catch {
    return {};
  }
}

export default function App() {
  const [cart, setCart] = useState<Cart>(loadCart);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const [status] = useState(() => getOpenStatus());

  useReveal();

  useEffect(() => {
    try {
      if (Object.keys(cart).length === 0) {
        window.localStorage.removeItem(CART_KEY);
      } else {
        window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
      }
    } catch {
      // Storage can be unavailable in private mode; the order still works for this visit.
    }
  }, [cart]);

  const addToCart = (id: string) => {
    setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart((current) => {
      const qty = (current[id] ?? 0) - 1;
      const next = { ...current };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  };

  const deleteFromCart = (id: string) => {
    setCart((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  };

  const openBooking = () => {
    setOrderOpen(false);
    setBookingOpen(true);
  };

  const openOrder = () => {
    setBookingOpen(false);
    setOrderOpen(true);
  };

  const browseMenu = () => {
    setOrderOpen(false);
    window.setTimeout(() => {
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header cartCount={cartCount(cart)} onBook={openBooking} onOpenOrder={openOrder} />

      <main id="main">
        <Hero status={status} onBook={openBooking} />
        <MenuSection
          cart={cart}
          onAdd={addToCart}
          onRemove={removeFromCart}
          onBook={openBooking}
        />
        <Reviews />
        <Visit status={status} />
        <FinalCta onBook={openBooking} />
      </main>

      <Footer />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      <OrderDrawer
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
        cart={cart}
        onAdd={addToCart}
        onRemove={removeFromCart}
        onDelete={deleteFromCart}
        onBrowse={browseMenu}
      />
    </>
  );
}
