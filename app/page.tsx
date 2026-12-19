import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  BUILD_LIST,
  HERO,
  PACKAGES,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
} from '@/src/content/site';
import { buildRouteMetadata } from '@/lib/metadata';
import { Arrow, Btn, SectionHead } from '@/components/ui';
import { HeroComposite } from '@/components/MockupsClient';
import {
  HomeInteractive,
  type HomePackageCard,
  type HomeProcessCard,
  type HomeProjectCard,
  type HomeServiceCard,
} from '@/components/HomeInteractive';
import { FaqSection } from '@/components/FaqSection';
import { ContactSection } from '@/components/ContactSection';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';
export const metadata: Metadata = buildRouteMetadata('/');

export default function HomePage() {
  const services: HomeServiceCard[] = SERVICES.map((s) => ({
    slug: s.slug,
    number: s.number,
    title: s.title,
    shortLine: s.shortLine,
    image: s.image,
    imageAlt: s.imageAlt,
  }));

  const projects: HomeProjectCard[] = PROJECTS.map((p) => ({
    slug: p.slug,
    number: p.number,
    name: p.name,
    category: p.category,
    type: p.type,
    platform: p.platform,
    summary: p.summary,
    stack: p.stack,
    credit: p.credit,
    screenshot: p.screenshot,
    liveUrl: p.liveUrl,
    playStoreUrl: p.playStoreUrl,
    thumbnailLabel: p.thumbnailLabel,
    hasSecondaryScreenshot: Boolean(p.secondaryScreenshot),
    screenLabels: p.screenLabels,
  }));

  const packages: Record<'website' | 'android', HomePackageCard[]> = {
    website: PACKAGES.website.map((t) => ({
      id: t.id,
      name: t.name,
      tagline: t.tagline,
      highlights: t.features.slice(0, 2),
    })),
    android: PACKAGES.android.map((t) => ({
      id: t.id,
      name: t.name,
      tagline: t.tagline,
      highlights: t.features.slice(0, 2),
    })),
  };

  const processSteps: HomeProcessCard[] = PROCESS_STEPS.map((s) => ({
    number: s.number,
    duration: s.duration,
    title: s.title,
    line: s.line,
  }));

  return (
    <>
      <JsonLd routePath="/" />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__media-bg" aria-hidden="true">
          <Image
            src={HERO.heroImage}
            alt=""
            width={1600}
            height={900}
            sizes="100vw"
            quality={75}
            priority
            fetchPriority="high"
          />
          <div className="hero__scrim" />
        </div>

        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="label hero__eyebrow">{HERO.eyebrow}</p>
            <h1 id="hero-title" className="h1">
              Websites, software and apps that <em>bring you</em> customers.
            </h1>
            <p className="lead">{HERO.sub}</p>
            <div className="hero__ctas">
              <Btn href="/#contact">{HERO.primaryCta}</Btn>
              <Btn href="/#work" variant="outline">
                {HERO.secondaryCta}
              </Btn>
            </div>
            <p className="hero__trust-line">{HERO.trustStatement}</p>
            <ul className="hero__note" aria-label="Key commitments">
              {HERO.trust.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div className="hero__visual" data-rv="">
            <div className="hero__composite-wrap">
              <HeroComposite />
            </div>
          </div>
        </div>

        <div className="wrap">
          <div className="proof">
            <span className="label">What we build</span>
            <ul>
              {BUILD_LIST.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HomeInteractive
        services={services}
        projects={projects}
        packages={packages}
        processSteps={processSteps}
        servicesAside={
          <div className="split__aside">
            <div className="sticky">
              <span className="label label--accent">Services</span>
              <h2 className="h2" id="services-title">
                Everything you need to <em>build and launch.</em>
              </h2>
              <p className="lead">
                Tap any service card to view full deliverables, technology stack and timelines.
              </p>
              <div className="sticky__links">
                <Link className="tlink" href="/services">
                  Explore all services <Arrow />
                </Link>
                <Link className="tlink" href="/#contact">
                  Discuss Your Project <Arrow />
                </Link>
              </div>
            </div>
          </div>
        }
        workHeader={
          <div className="sec-row">
            <div className="sec-head">
              <span className="label label--accent">Selected work</span>
              <h2 className="h2" id="work-title">
                Products we have <em>built and launched.</em>
              </h2>
            </div>
            <p className="lead">
              Tap any project to inspect screens, architecture and technical scope.
            </p>
          </div>
        }
        packagesHeader={
          <div className="sec-row">
            <SectionHead
              id="packages-title"
              label="Packages"
              title={
                <>
                  Pick a package, <em>expand as you grow.</em>
                </>
              }
              intro="Tap any package to see complete deliverables. Free maintenance and support are included for up to 3 months."
            />
            <div style={{ justifySelf: 'start' }}>
              <Link className="tlink" href="/packages">
                Compare packages in detail <Arrow />
              </Link>
            </div>
          </div>
        }
        packagesNote={
          <p className="note">
            Share your requirements and we will send a written scope and quote within one working day.{' '}
            <Link className="tlink" href="/packages" style={{ fontSize: 14 }}>
              View full deliverables &amp; comparison
            </Link>
          </p>
        }
        processHeader={
          <div className="sec-row">
            <div className="sec-head">
              <span className="label label--accent">How we work</span>
              <h2 className="h2" id="process-title">
                Four steps, <em>start to launch.</em>
              </h2>
            </div>
            <div>
              <p className="lead">
                A written scope first, staged preview links during build, and free maintenance and support for up to 3 months.
              </p>
              <div style={{ marginTop: 14 }}>
                <Link className="tlink" href="/process">
                  See full process details <Arrow />
                </Link>
              </div>
            </div>
          </div>
        }
      />
      <FaqSection />
      <ContactSection />
    </>
  );
}
