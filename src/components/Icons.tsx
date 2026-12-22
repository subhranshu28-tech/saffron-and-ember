import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
  ...props,
});

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

export function Star(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 0, ...props })} fill="currentColor" stroke="none">
      <path d="M12 2.6l2.84 5.9 6.46.86-4.74 4.5 1.19 6.44L12 17.18 6.25 20.3 7.44 13.86 2.7 9.36l6.46-.86L12 2.6z" />
    </svg>
  );
}

export function MapPin(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20 10.2c0 5.4-8 11.3-8 11.3s-8-5.9-8-11.3a8 8 0 1 1 16 0z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  );
}

export function Clock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.6 3.7h2.9l1.5 4-2 1.3a12.4 12.4 0 0 0 6 6l1.3-2 4 1.5v2.9a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.9a2 2 0 0 1 2-2.2z" />
    </svg>
  );
}

export function Bag(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5.5 8.5h13l1 11.5h-15l1-11.5z" />
      <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
    </svg>
  );
}

export function Plus(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Minus(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function Trash(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M9 7V4.8h6V7M6.5 7l.8 12.2h9.4L17.5 7M10 11v4.5M14 11v4.5" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Calendar(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </svg>
  );
}

export function Users(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.2 20a5.8 5.8 0 0 1 11.6 0M16 5.4a3 3 0 0 1 0 5.6M17.5 14.4a5.2 5.2 0 0 1 3.3 4.8" />
    </svg>
  );
}

export function Leaf(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 19c0-8 5.2-13 14-13 0 8.6-4.8 13.4-12.5 13.4M5 19c2-5 5.3-8.2 9.5-10.2" />
    </svg>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 0, ...props })} fill="currentColor" stroke="none">
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2.1 22l5.34-1.4a9.8 9.8 0 0 0 4.6 1.18h.01c5.43 0 9.84-4.4 9.84-9.84C21.9 6.4 17.47 2 12.04 2zm0 17.96h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.17.83.85-3.1-.2-.31a8.08 8.08 0 0 1-1.24-4.33c0-4.5 3.66-8.16 8.17-8.16a8.17 8.17 0 0 1 8.15 8.17c0 4.5-3.66 8.16-8.12 8.16zm4.48-6.1c-.24-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.81-.77.97-.14.17-.29.19-.53.06-.24-.12-1.04-.38-1.98-1.22a7.4 7.4 0 0 1-1.37-1.7c-.14-.25-.02-.38.1-.5.11-.12.25-.29.37-.43.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.16 1.73 2.64 4.2 3.7.59.26 1.04.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.45-.6 1.65-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.17-.46-.3z" />
    </svg>
  );
}

export function Flame(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 0, ...props })} fill="currentColor" stroke="none">
      <path d="M12 2c1.6 3.6 5.6 5.8 5.6 11a5.6 5.6 0 0 1-11.2 0c0-2 .8-3.6 2-5 .1 1.7.9 2.8 2 3.3C10.2 8 11.2 5 12 2z" />
    </svg>
  );
}
