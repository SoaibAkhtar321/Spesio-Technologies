import { useState, type ReactNode } from 'react';

/**
 * Hand-built UI illustrations. They show the kind of things we build
 * (a website, an Android app, an enquiry landing in your inbox) using
 * our own projects as subject matter. No stock or AI imagery.
 */

export function BrowserFrame({ url, children, className = '' }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser__bar" aria-hidden="true">
        <span className="browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser__url">{url}</span>
      </div>
      <div className="browser__body">{children}</div>
    </div>
  );
}

/** Hero composite: website, Android app, admin dashboard and incoming enquiry working together across all screen sizes. */
export function HeroComposite() {
  return (
    <div className="composite" role="img" aria-label="Illustration of a business website, an Android app, an admin dashboard and an enquiry notification built by Spesio Technologies">
      <div className="composite__top">
        <BrowserFrame url="yourbusiness.com" className="composite__browser">
          <div className="gsite">
            <div className="gsite__nav">
              <span className="gsite__logo" />
              <span>Home</span>
              <span>Services</span>
              <span>About</span>
              <em>Contact</em>
            </div>
            <div className="gsite__hero">
              <div>
                <p className="gsite__h">
                  Your business,
                  <br />
                  <i>built</i> for growth.
                </p>
                <span className="gsite__p" />
                <span className="gsite__p short" />
                <div className="gsite__btns">
                  <em>Start a project</em>
                  <span>Our work</span>
                </div>
              </div>
              <div className="gsite__img">
                <span className="sun" />
                <span className="hill h1" />
                <span className="hill h2" />
              </div>
            </div>
            <div className="gsite__cards">
              {['Fast', 'Secure', 'Mobile ready'].map((t, i) => (
                <div key={t}>
                  <span className={`gsite__icon c${i}`} />
                  <b>{t}</b>
                  <span className="gsite__p" />
                </div>
              ))}
            </div>
          </div>
        </BrowserFrame>

        <div className="phone composite__phone" aria-hidden="true">
          <div className="phone__notch" />
          <p className="phone__title">Orders</p>
          {[0, 1, 2].map((i) => (
            <div key={i} className="gapp__row">
              <span className={`gapp__img c${i}`} />
              <span className="gapp__lines">
                <i />
                <i className="short" />
              </span>
              <em className={i === 0 ? 'new' : ''}>{i === 0 ? 'New' : 'Done'}</em>
            </div>
          ))}
          <div className="phone__cta">Track order</div>
        </div>
      </div>

      <div className="composite__bottom" aria-hidden="true">
        <div className="dash composite__dash">
          <div className="dash__head">
            <b>Admin dashboard</b>
            <small>This week</small>
          </div>
          <div className="dash__bars">
            {[38, 52, 46, 70, 62, 84, 76].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        <div className="toast composite__toast">
          <span className="toast__icon">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M2 4h12v8H2zM2 4l6 5 6-5" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </span>
          <span>
            <b>New enquiry</b>
            <small>From your website · Reply today</small>
          </span>
        </div>
      </div>
    </div>
  );
}

/** Small illustration for each service card. */
export function ServiceArt({ kind }: { kind: string }) {
  if (kind === 'website-development' || kind === 'websites-ecommerce')
    return (
      <div className="sart" aria-hidden="true">
        <div className="sart__browser">
          <span className="sart__bar" />
          <span className="sart__h" />
          <span className="sart__p" />
          <span className="sart__btn" />
          <span className="sart__img" />
        </div>
      </div>
    );
  if (kind === 'web-app-development' || kind === 'custom-software' || kind === 'erp-dashboards')
    return (
      <div className="sart" aria-hidden="true">
        <div className="sart__dash">
          <span className="sart__side" />
          <div className="sart__chart">
            {[40, 65, 50, 80, 70, 95].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <span className="sart__rows" />
        </div>
      </div>
    );
  if (kind === 'android-app-development' || kind === 'android-applications')
    return (
      <div className="sart" aria-hidden="true">
        <div className="sart__phone">
          <span className="sart__tile" />
          <span className="sart__tile" />
          <span className="sart__tile is-amber" />
          <span className="sart__tile" />
          <span className="sart__nav" />
        </div>
      </div>
    );
  return (
    <div className="sart" aria-hidden="true">
      <div className="sart__chat">
        <span className="sart__msg">Do you deliver to Noida?</span>
        <span className="sart__msg is-bot">Yes, delivery to Noida takes 2 days.</span>
        <span className="sart__typing">
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}

/** Arched window with a drawn landscape, placed behind the hero composite. */
export function HeroArch() {
  return (
    <svg className="hero-arch" viewBox="0 0 400 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d9ad" />
          <stop offset="0.55" stopColor="#e9b46e" />
          <stop offset="1" stopColor="#d5851f" />
        </linearGradient>
        <clipPath id="archclip">
          <path d="M0 520V200C0 90 90 0 200 0s200 90 200 200v320z" />
        </clipPath>
      </defs>
      <g clipPath="url(#archclip)">
        <rect width="400" height="520" fill="url(#sky)" />
        <circle cx="250" cy="250" r="54" fill="#fbe7c4" opacity="0.9" />
        <path d="M0 330 C80 280 150 300 220 270 S340 250 400 280 V520 H0z" fill="#a7bb8e" />
        <path d="M0 380 C90 340 170 370 250 340 S360 330 400 350 V520 H0z" fill="#87a96b" />
        <path d="M0 430 C110 400 200 430 290 410 S370 400 400 410 V520 H0z" fill="#5f7d4a" />
        <path d="M0 470 C120 455 240 480 400 460 V520 H0z" fill="#4f6b3c" />
      </g>
      <path d="M1 520V200C1 90.6 90.6 1 200 1s199 89.6 199 199v320" fill="none" stroke="rgba(58,42,30,0.18)" strokeWidth="2" />
    </svg>
  );
}

/**
 * Returns optional numbered screenshots discovered in public/work/
 * (for example public/work/chahat-1.jpg, chahat-2.jpg).
 * Always returns an empty array when no matching files exist.
 */
export function getWorkScreens(slug: string): string[] {
  if (typeof __WORK_SCREENS__ === 'undefined' || !__WORK_SCREENS__) return [];
  return __WORK_SCREENS__[slug] ?? [];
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
        <img
          src={src}
          alt={alt}
          width={540}
          height={1170}
          loading="lazy"
          decoding="async"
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

  // Order visually: left = Chat (index 1), center = Swipe Discovery (index 0), right = Video Call (index 2)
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
          <img
            src={slot.src}
            alt={`${name} Android app screen: ${slot.label}`}
            width={360}
            height={780}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        </div>
      ))}
    </div>
  );
}

/** Detailed mini screens of each real project for the work section. */
export function LiveShot({ src, url, alt }: { src: string; url: string; alt: string }) {
  return (
    <BrowserFrame url={url} className="pscreen">
      <img className="liveshot" src={src} alt={alt} width={1440} height={810} loading="lazy" decoding="async" />
    </BrowserFrame>
  );
}

export function ProjectScreen({ slug }: { slug: string }) {
  if (slug === 'chahat')
    return (
      <div className="cb ch pscreen" aria-hidden="true">
        <div className="phone cb__phone ch__phone">
          <div className="phone__notch" />
          <p className="phone__title">Discover</p>
          <div className="ch__card">
            <span className="ch__avatar" />
            <div className="ch__card-meta">
              <b>New connection</b>
              <small>City filter · Verified</small>
            </div>
            <div className="ch__tags">
              <span>Music</span>
              <span>Travel</span>
            </div>
          </div>
          <div className="ch__actions">
            <span>Pass</span>
            <em>Like</em>
          </div>
        </div>

        <div className="phone cb__phone ch__phone is-mid">
          <div className="phone__notch" />
          <p className="phone__title">Chahat chat</p>
          <div className="ch__msg is-in">Hi, saw we both enjoy travel.</div>
          <div className="ch__msg is-out">Yes! Good to connect here.</div>
          <div className="ch__voice">
            <i />
            <span className="ch__wave">
              <b style={{ height: '40%' }} />
              <b style={{ height: '85%' }} />
              <b style={{ height: '55%' }} />
              <b style={{ height: '100%' }} />
              <b style={{ height: '65%' }} />
              <b style={{ height: '45%' }} />
            </span>
            <small>0:14</small>
          </div>
          <div className="phone__cta">Private chat</div>
        </div>

        <div className="phone cb__phone ch__phone">
          <div className="phone__notch" />
          <p className="phone__title">Video call</p>
          <div className="ch__call">
            <span className="ch__call-main" />
            <span className="ch__call-pip" />
            <small className="ch__call-time">04:18</small>
          </div>
          <div className="ch__call-bar">
            <span />
            <span />
            <em />
          </div>
        </div>
      </div>
    );

  if (slug === 'property-planet')
    return (
      <BrowserFrame url="propertyplanet.vercel.app" className="pscreen">
        <div className="pp">
          <div className="pp__nav">
            <b>Property Planet</b>
            <span>Buy</span>
            <span>Sell</span>
            <span>Agents</span>
            <em>List a plot</em>
          </div>
          <div className="pp__body">
            <aside className="pp__filters">
              <p>Filters</p>
              {['Residential', 'Farm land', 'Commercial'].map((f, i) => (
                <label key={f}>
                  <i className={i === 0 ? 'on' : ''} />
                  {f}
                </label>
              ))}
              <p>Area</p>
              <span className="pp__range">
                <i />
              </span>
            </aside>
            <div className="pp__map">
              {[
                [20, 28],
                [44, 52],
                [66, 30],
                [78, 68],
                [32, 74],
              ].map(([x, y], i) => (
                <i key={i} className={i === 2 ? 'hot' : ''} style={{ left: `${x}%`, top: `${y}%` }} />
              ))}
              <div className="pp__pop">
                <b>Residential plot</b>
                <small>Approved listing · Enquire</small>
              </div>
            </div>
          </div>
          <div className="pp__list">
            {['Residential plot', 'Farm land', 'Corner plot', 'Commercial plot'].map((t, i) => (
              <div key={t}>
                <span className={`pp__thumb t${i}`} />
                <b>{t}</b>
                <small>Greater Noida</small>
              </div>
            ))}
          </div>
        </div>
      </BrowserFrame>
    );
  if (slug === 'eifa-couture')
    return (
      <BrowserFrame url="eifacouture.com" className="pscreen">
        <div className="ec">
          <div className="ec__nav">
            <span>New in</span>
            <span>Kurtas</span>
            <b>EIFA COUTURE</b>
            <span>Sarees</span>
            <span>Cart (2)</span>
          </div>
          <div className="ec__hero">
            <div>
              <small>Hand embroidered in Lucknow</small>
              <p>The Chikankari edit</p>
              <em>Shop the collection</em>
            </div>
            <span className="ec__motif" />
          </div>
          <div className="ec__grid">
            {[0, 1, 2, 3].map((i) => (
              <div key={i}>
                <span className={`ec__tile t${i}`} />
                <i />
                <i className="short" />
              </div>
            ))}
          </div>
        </div>
      </BrowserFrame>
    );
  return (
    <div className="cb pscreen" aria-hidden="true">
      <div className="phone cb__phone">
        <div className="phone__notch" />
        <p className="phone__title">Menu</p>
        {['Masala dosa', 'Veg thali', 'Cold coffee'].map((t, i) => (
          <div key={t} className="cb__item">
            <span className={`cb__img t${i}`} />
            <span>{t}</span>
            <em>+</em>
          </div>
        ))}
        <div className="phone__cta">View cart</div>
      </div>
      <div className="phone cb__phone is-mid">
        <div className="phone__notch" />
        <p className="phone__title">Pickup slots</p>
        {['12:00', '12:15', '12:30', '12:45'].map((t, i) => (
          <div key={t} className={`phone__slot${i === 1 ? ' is-active' : ''}`}>
            <span>{t}</span>
            <i style={{ width: `${[70, 100, 45, 20][i]}%` }} />
          </div>
        ))}
        <div className="phone__cta">Place order</div>
      </div>
      <div className="phone cb__phone">
        <div className="phone__notch" />
        <p className="phone__title">Order status</p>
        {['Order placed', 'Being prepared', 'Ready for pickup'].map((t, i) => (
          <div key={t} className={`cb__step${i < 2 ? ' done' : ''}`}>
            <i />
            <span>{t}</span>
          </div>
        ))}
        <div className="cb__note">Pickup at 12:15</div>
      </div>
    </div>
  );
}
