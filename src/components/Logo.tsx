import { restaurant } from '../data/restaurant';

interface LogoProps {
  light?: boolean;
  className?: string;
}

/** Saffron-petal flame mark + wordmark. `light` switches the type to cream for dark backgrounds. */
export function Logo({ light = false, className = '' }: LogoProps) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''} ${className}`.trim()}>
      <svg
        className="logo__mark"
        viewBox="0 0 44 44"
        role="img"
        aria-label={`${restaurant.name} logo`}
      >
        <rect width="44" height="44" rx="14" fill="var(--accent)" />
        <path
          d="M22 8.5c2.6 5.3 8.1 8.3 8.1 15.3A8.1 8.1 0 0 1 13.9 24c0-2.6.9-4.8 2.4-6.6.2 2.1 1.1 3.5 2.5 4.2.5-5 1.8-9.3 3.2-13.1Z"
          fill="#FBF6EE"
        />
        <path
          d="M22 20.2c1.5 2.8 4.1 4.5 4.1 7.5a4.1 4.1 0 0 1-8.2 0c0-3 2.6-4.7 4.1-7.5Z"
          fill="var(--accent)"
        />
      </svg>
      <span className="logo__type">
        <span className="logo__name">Saffron <em>&</em> Ember</span>
        <span className="logo__sub">Indian fire kitchen</span>
      </span>
    </span>
  );
}
