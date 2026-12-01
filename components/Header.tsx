'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './ThemeToggle';
import { Btn } from './ui';

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export function Header({ nav }: { nav: readonly NavItem[] }) {
  const pathname = usePathname() || '/';
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const open = openForPath === pathname;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenForPath((prevPath) => {
      const wasOpen = prevPath === pathname;
      const shouldOpen = typeof next === 'function' ? next(wasOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const isNavActive = (href: string) => {
    if (href.startsWith('/#')) return false;
    if (href === '/services') return pathname === '/services' || pathname.startsWith('/services/');
    return pathname === href;
  };

  return (
    <header className={`hdr${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap hdr__in">
        <Link href="/" className="brand">
          <Image src="/brand/spesio-mark-96.png" alt="Spesio Technologies logo" width={30} height={30} priority />
          <span>Spesio Technologies</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isNavActive(n.href) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hdr__actions">
          <ThemeToggle />
          <div className="hdr__cta">
            <Btn href="/contact" size="sm">
              Start a Project
            </Btn>
          </div>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <div id="mobile-nav" className={`mnav${open ? ' open' : ''}`}>
        <nav className="wrap" aria-label="Mobile">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={isNavActive(n.href) ? 'page' : undefined}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
          <Btn href="/contact" onClick={() => setOpen(false)}>
            Start a Project
          </Btn>
        </nav>
      </div>
    </header>
  );
}
