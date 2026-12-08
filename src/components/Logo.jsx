'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: dark N on an emerald disc (same drawing as public/brand/natixtv-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <circle cx="32" cy="32" r="32" fill="#10b981" />
      <path d="M19 46V18h6.5l13 18V18H45v28h-6.5l-13-18v18z" fill="#04120d" />
      <rect x="21" y="51" width="22" height="3" rx="1.5" fill="#04120d" />
    </svg>
  );
}

/** NatixTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="NatixTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Natix</span>
        <span className="mi-logo__sub">TV</span>
      </span>
    </Link>
  );
}
