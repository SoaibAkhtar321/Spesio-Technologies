'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BrowserFrame, ProjectScreen } from './Mockups';

interface HeroPair {
  id: string;
  tab: string;
  webTitle: string;
  webUrl: string;
  webImg: string;
  webHref: string;
  appTitle: string;
  appTag: string;
  appImg: string;
  appHref: string;
}

const HERO_PAIRS: HeroPair[] = [
  {
    id: 'store-dating',
    tab: 'Store & Dating',
    webTitle: 'Eifa Couture',
    webUrl: 'eifacouture.com',
    webImg: '/work/eifa-couture.jpg',
    webHref: '/work/eifa-couture',
    appTitle: 'Chahat',
    appTag: 'Android dating app',
    appImg: '/work/chahat-1.jpg',
    appHref: '/work/chahat',
  },
  {
    id: 'property-slots',
    tab: 'Property & Slots',
    webTitle: 'Property Planet',
    webUrl: 'propertyplanet.vercel.app',
    webImg: '/work/property-planet.jpg',
    webHref: '/work/property-planet',
    appTitle: 'CampusBite',
    appTag: 'Slot-based ordering',
    appImg: '/work/campusbite-2.jpg',
    appHref: '/work/campusbite',
  },
  {
    id: 'academy-ops',
    tab: 'Academy',
    webTitle: 'Mastermind Academy',
    webUrl: 'mastermind-zc8l.netlify.app',
    webImg: '/work/mastermind-academy.jpg',
    webHref: '/work/mastermind-academy',
    appTitle: 'CampusBite',
    appTag: 'Shopkeeper panel',
    appImg: '/work/campusbite-3.jpg',
    appHref: '/work/campusbite',
  },
  {
    id: 'b2b-wholesale',
    tab: 'B2B',
    webTitle: 'MK Traders',
    webUrl: 'mktraders.cc',
    webImg: '/assets/aistudio/image_e8e6833e.png',
    webHref: '/work/mk-traders',
    appTitle: 'Chahat',
    appTag: 'Android dating app',
    appImg: '/work/chahat-1.jpg',
    appHref: '/work/chahat',
  },
];

/** Hero showcase: layered live desktop browser and real Android phone preview of shipped client work. */
export function HeroComposite() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = HERO_PAIRS[activeIdx] ?? HERO_PAIRS[0];

  return (
    <div className="hstage" aria-label="Live preview of websites and Android apps built by Spesio Technologies">
      <div className="hstage__bar">
        <span className="hstage__eyebrow">Shipped work · Web + Android</span>
        <div className="hstage__tabs" role="tablist" aria-label="Switch hero product preview">
          {HERO_PAIRS.map((pair, i) => (
            <button
              key={pair.id}
              type="button"
              role="tab"
              aria-selected={activeIdx === i}
              className={`hstage__tab${activeIdx === i ? ' is-active' : ''}`}
              onClick={() => setActiveIdx(i)}
            >
              {pair.tab}
            </button>
          ))}
        </div>
      </div>

      <div className="hstage__canvas">
        <Link href={active.webHref} className="hstage__browser-link" aria-label={`View ${active.webTitle} web case study`}>
          <BrowserFrame url={active.webUrl} className="hstage__browser">
            <Image
              src={active.webImg}
              alt={`${active.webTitle} website screenshot`}
              width={1440}
              height={900}
              sizes="(max-width: 639px) 92vw, (max-width: 1039px) 85vw, 540px"
              priority
              fetchPriority="high"
            />
          </BrowserFrame>
        </Link>

        <Link href={active.appHref} className="hstage__phone-link" aria-label={`View ${active.appTitle} Android app case study`}>
          <div className="hstage__phone">
            <div className="hstage__phone-notch" aria-hidden="true" />
            <Image
              src={active.appImg}
              alt={`${active.appTitle} ${active.appTag} screen`}
              width={540}
              height={1170}
              sizes="(max-width: 639px) 120px, 190px"
              priority
              fetchPriority="high"
            />
          </div>
        </Link>
      </div>

      <div className="hstage__foot">
        <Link href={active.webHref} className="hstage__chip">
          <span className="hstage__dot hstage__dot--web" aria-hidden="true" />
          <span>
            <small>Website</small>
            <strong>{active.webTitle}</strong>
          </span>
        </Link>
        <Link href={active.appHref} className="hstage__chip">
          <span className="hstage__dot hstage__dot--app" aria-hidden="true" />
          <span>
            <small>{active.appTag}</small>
            <strong>{active.appTitle}</strong>
          </span>
        </Link>
      </div>
    </div>
  );
}

/**
 * Renders a real Android screenshot inside a clean phone frame,
 * falling back to the original ProjectScreen mockup if the image fails to load.
 */
export function PhoneShot({ src, alt, fallbackSlug }: { src: string; alt: string; fallbackSlug: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <ProjectScreen slug={fallbackSlug} />;
  return (
    <div className="phoneshot">
      <div className="phoneshot__frame">
        <div className="phoneshot__notch" aria-hidden="true" />
        <Image
          src={src}
          alt={alt}
          width={540}
          height={1170}
          sizes="(max-width: 760px) 80vw, 280px"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </div>
    </div>
  );
}

/**
 * Displays up to three real Android screenshots side by side in sleek phone bezels
 * (chat on the left, main swipe discovery elevated in the center, video call on the right).
 * On narrow mobile thumbnails only the center screen is shown; falls back cleanly to ProjectScreen on error.
 */
export function PhoneTrio({
  screens,
  name,
  labels,
  fallbackSlug,
}: {
  screens: string[];
  name: string;
  labels?: string[];
  fallbackSlug: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed || screens.length === 0) return <ProjectScreen slug={fallbackSlug} />;
  if (screens.length < 3) {
    return (
      <PhoneShot
        src={screens[0]}
        alt={`${name} Android app screenshot`}
        fallbackSlug={fallbackSlug}
      />
    );
  }

  const slots = [
    { src: screens[1], label: labels?.[1] ?? 'Chat', mid: false },
    { src: screens[0], label: labels?.[0] ?? 'Discover', mid: true },
    { src: screens[2], label: labels?.[2] ?? 'Video call', mid: false },
  ];

  return (
    <div className="phonetrio pscreen">
      {slots.map((slot) => (
        <div key={slot.src} className={`phonetrio__phone${slot.mid ? ' is-mid' : ''}`}>
          <div className="phonetrio__notch" aria-hidden="true" />
          <Image
            src={slot.src}
            alt={`${name} Android app screen: ${slot.label}`}
            width={360}
            height={780}
            sizes="(max-width: 760px) 34vw, 180px"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        </div>
      ))}
    </div>
  );
}
