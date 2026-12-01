import Image from 'next/image';
import Link from 'next/link';
import { LEGAL, PROJECTS, SERVICES, SITE } from '@/src/content/site';
import { CookieSettingsButton } from './Consent';

export function Footer() {
  const hasGA = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__grid">
          <div className="ftr__intro">
            <Link href="/" className="brand">
              <Image src="/brand/spesio-mark-96.png" alt="Spesio Technologies logo" width={30} height={30} loading="lazy" />
              <span>Spesio Technologies</span>
            </Link>
            <p className="muted">
              Websites, e-commerce stores, Android apps, custom ERP software and AI integrations. Based in Uttar Pradesh, serving businesses across Delhi NCR and all over India.
            </p>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              <li>
                <Link href="/services">All services</Link>
              </li>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li>
                <Link href="/packages">Packages</Link>
              </li>
              <li>
                <Link href="/process">Process</Link>
              </li>
              <li>
                <Link href="/about">About us</Link>
              </li>
              <li>
                <Link href="/areas-we-serve">Areas we serve</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              {PROJECTS.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`}>{p.name} case study</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
              <li>
                <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              {SITE.socials.linkedin && (
                <li>
                  <a href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
              )}
              {SITE.socials.github && (
                <li>
                  <a href={SITE.socials.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="ftr__mark" data-text="Spesio Technologies" aria-hidden="true" />
        <div className="ftr__base">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {SITE.name}. {SITE.location}.
          </span>
          <nav aria-label="Legal">
            {LEGAL.map((l) => (
              <Link key={l.slug} href={`/${l.slug}`}>
                {l.title}
              </Link>
            ))}
            {hasGA && <CookieSettingsButton />}
          </nav>
        </div>
      </div>
    </footer>
  );
}
