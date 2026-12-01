'use client';

import { useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';

/**
 * Cookie consent for Google Analytics 4.
 * Nothing is shown and nothing is loaded unless NEXT_PUBLIC_GA_MEASUREMENT_ID is set.
 * GA only loads after the visitor clicks Accept. The choice is stored locally and
 * can be changed from the "Cookie settings" link in the footer.
 */
export const GA_ID: string | undefined = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || undefined;
const KEY = 'spesio-cookie-consent';

let forceShow = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

function readChoice(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function loadGA(id: string) {
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  if (document.getElementById('ga4')) return;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', id, { anonymize_ip: true });
  const s = document.createElement('script');
  s.id = 'ga4';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

export function openCookieSettings() {
  forceShow = true;
  notify();
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener('storage', callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot() {
  if (!GA_ID) return false;
  if (forceShow) return true;
  const choice = readChoice();
  return choice !== 'accepted' && choice !== 'declined';
}

function getServerSnapshot() {
  return false;
}

export function CookieSettingsButton() {
  if (!GA_ID) return null;
  return (
    <button type="button" onClick={openCookieSettings}>
      Cookie settings
    </button>
  );
}

export function CookieConsent() {
  const show = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (!GA_ID) return;
    if (readChoice() === 'accepted') loadGA(GA_ID);
  }, []);

  const decide = (accepted: boolean) => {
    forceShow = false;
    try {
      localStorage.setItem(KEY, accepted ? 'accepted' : 'declined');
    } catch {
      /* storage unavailable */
    }
    if (accepted && GA_ID) loadGA(GA_ID);
    if (!accepted && document.getElementById('ga4')) window.location.reload();
    notify();
  };

  if (!GA_ID || !show) return null;
  return (
    <div className="cookie" role="dialog" aria-live="polite" aria-label="Cookie consent">
      <p>
        We use analytics cookies (Google Analytics) to understand how visitors use this site. They are only set if you accept. See our{' '}
        <Link href="/privacy-policy">privacy policy</Link>.
      </p>
      <div className="cookie__btns">
        <button type="button" className="btn btn--sm" onClick={() => decide(true)}>
          Accept
        </button>
        <button type="button" className="btn btn--outline btn--sm" onClick={() => decide(false)}>
          Decline
        </button>
      </div>
    </div>
  );
}
