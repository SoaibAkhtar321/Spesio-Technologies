import type { ReactNode } from 'react';
import Image from 'next/image';

/**
 * Product showcase frames and UI illustrations built around real projects
 * delivered by Spesio Technologies.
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

/** Detailed mini screens of each real project for the work section. */
export function LiveShot({ src, url, alt }: { src: string; url: string; alt: string }) {
  return (
    <BrowserFrame url={url} className="pscreen">
      <Image
        className="liveshot"
        src={src}
        alt={alt}
        width={1440}
        height={810}
        sizes="(max-width: 640px) 94vw, (max-width: 1040px) 46vw, 560px"
        loading="lazy"
      />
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
  if (slug === 'mastermind-academy')
    return (
      <BrowserFrame url="mastermind-zc8l.netlify.app" className="pscreen">
        <div className="ec">
          <div className="ec__nav">
            <span>Programs</span>
            <span>About</span>
            <b>MASTERMIND ACADEMY</b>
            <span>Lecturers</span>
            <span>Contact</span>
          </div>
          <div className="ec__hero">
            <div>
              <small>Nehru Nagar, Belagavi · Online &amp; Offline</small>
              <p>Competitive &amp; Spoken English</p>
              <em>Enquire now</em>
            </div>
            <span className="ec__motif" />
          </div>
        </div>
      </BrowserFrame>
    );
  if (slug === 'mk-traders')
    return (
      <BrowserFrame url="mktraders.cc" className="pscreen">
        <div className="ec">
          <div className="ec__nav">
            <span>Rice &amp; Honey</span>
            <span>Spices</span>
            <b>MK TRADERS</b>
            <span>Clothing</span>
            <span>Hardware</span>
          </div>
          <div className="ec__hero">
            <div>
              <small>Multi-Category B2B Marketplace</small>
              <p>Retail &amp; Wholesale Supply</p>
              <em>Browse 6 categories</em>
            </div>
            <span className="ec__motif" />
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
