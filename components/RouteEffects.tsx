'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { scrollToTarget } from '@/lib/scroll';

/** Adds `.in` to [data-rv] elements as they enter or sit above the viewport, and handles hash anchor offset. */
export function RouteEffects() {
  const pathname = usePathname() || '/';

  useEffect(() => {
    const revealVisible = () => {
      const limit = window.innerHeight + 140;
      document.querySelectorAll('[data-rv]:not(.in)').forEach((el) => {
        if (el.getBoundingClientRect().top <= limit) {
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '140px 0px 140px 0px', threshold: 0 },
    );

    const scan = () => {
      revealVisible();
      document.querySelectorAll('[data-rv]:not(.in)').forEach((el) => io.observe(el));
    };

    revealVisible();
    document.documentElement.classList.add('js');
    scan();

    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('main') ?? document.body, { childList: true, subtree: true });
    document.addEventListener('scroll', revealVisible, { capture: true, passive: true });
    window.addEventListener('resize', revealVisible, { passive: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener('scroll', revealVisible, { capture: true });
      window.removeEventListener('resize', revealVisible);
    };
  }, [pathname]);

  useEffect(() => {
    const syncHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const decoded = decodeURIComponent(id);
      if (document.getElementById(decoded)) {
        window.setTimeout(() => scrollToTarget(decoded, true), 30);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname]);

  return null;
}
