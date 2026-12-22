import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { ArrowRight, Bag, Close, MenuIcon } from './Icons';

interface HeaderProps {
  cartCount: number;
  onBook: () => void;
  onOpenOrder: () => void;
}

const navLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit us', href: '#visit' },
];

export function Header({ cartCount, onBook, onOpenOrder }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleBook = () => {
    setMobileOpen(false);
    onBook();
  };

  const handleOrder = () => {
    setMobileOpen(false);
    onOpenOrder();
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand-link" aria-label="Saffron & Ember — back to top">
          <Logo />
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={`header-actions ${cartCount > 0 ? 'has-order' : ''}`}>
          {cartCount > 0 && (
            <button
              type="button"
              className="order-pill"
              onClick={handleOrder}
              aria-label={`View your order, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            >
              <Bag width={18} height={18} />
              <span className="order-pill__label">Order</span>
              <span className="order-pill__count" aria-hidden="true">
                {cartCount}
              </span>
            </button>
          )}
          <button type="button" className="btn btn-primary btn-sm header-book" onClick={handleBook}>
            <span className="header-book__long">Book a table</span>
            <span className="header-book__short">Book</span>
            <ArrowRight width={16} height={16} />
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <Close /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <button
            type="button"
            className="mobile-nav-backdrop"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => setMobileOpen(false)}
          />
          <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                {link.label}
                <ArrowRight width={17} height={17} />
              </a>
            ))}
            <div className="mobile-nav__actions">
              <button type="button" className="btn btn-primary btn-block" onClick={handleBook}>
                Book a table
                <ArrowRight width={17} height={17} />
              </button>
              {cartCount > 0 && (
                <button type="button" className="btn btn-outline btn-block" onClick={handleOrder}>
                  <Bag width={17} height={17} />
                  View order · {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </button>
              )}
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
