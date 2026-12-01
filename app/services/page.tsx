import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SERVICE_PILLARS, SERVICES, getProject } from '@/src/content/site';
import { buildRouteMetadata } from '@/lib/metadata';
import { getWorkScreens } from '@/lib/work-screens';
import { Arrow, Breadcrumbs, Btn } from '@/components/ui';
import { ScrollLink } from '@/components/ScrollLink';
import { LiveShot, ProjectScreen, ServiceArt } from '@/components/Mockups';
import { PhoneShot, PhoneTrio } from '@/components/MockupsClient';
import { ContactSection } from '@/components/ContactSection';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';
export const metadata: Metadata = buildRouteMetadata('/services');

export default function ServicesPage() {
  return (
    <article>
      <JsonLd routePath="/services" />
      <header className="phero">
        <div className="wrap">
          <Breadcrumbs items={[['Home', '/'], ['Services']]} />
          <span className="label label--accent">Services</span>
          <h1 className="h1">Websites, Android apps, custom software, ERP &amp; AI.</h1>
          <p className="lead">
            End-to-end engineering for growing businesses across Uttar Pradesh, Delhi NCR and all over India. Scoped in writing, built directly with the engineer, and handed over with full source code.
          </p>
          <div className="phero__ctas">
            <Btn href="#contact">Start a Project</Btn>
            <Btn href="/packages" variant="outline">
              View packages
            </Btn>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div className="svc-pillars">
            {SERVICE_PILLARS.map((pillar) => {
              const linkedProject = pillar.projectSlug ? getProject(pillar.projectSlug) : undefined;
              const isLiveShot = Boolean(
                pillar.visualType === 'screenshot' && linkedProject?.screenshot && linkedProject?.liveUrl,
              );

              return (
                <article key={pillar.id} className="svc-pillar" data-rv="">
                  <div className="svc-pillar__content">
                    <span className="label label--accent">Service {pillar.number}</span>
                    <h2 className="h2">{pillar.title}</h2>
                    <p className="lead">{pillar.summary}</p>
                    <p className="muted">{pillar.details}</p>
                    <ul className="ticks">
                      {pillar.useCases.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="svc-pillar__actions">
                      <Link className="tlink" href={`/services/${pillar.slug}`}>
                        Service details <Arrow />
                      </Link>
                      {linkedProject && (
                        <Link className="tlink" href={`/work/${linkedProject.slug}`}>
                          View {linkedProject.name} case study <Arrow />
                        </Link>
                      )}
                      <ScrollLink className="tlink" targetId="contact">
                        Discuss your project <Arrow />
                      </ScrollLink>
                    </div>
                  </div>

                  <figure className="svc-pillar__media">
                    {isLiveShot && linkedProject?.screenshot && linkedProject.liveUrl ? (
                      <LiveShot
                        src={linkedProject.screenshot}
                        url={linkedProject.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                        alt={`Live screenshot of ${linkedProject.name}`}
                      />
                    ) : pillar.id === 'android-applications' ? (() => {
                      const androidSlug = linkedProject?.slug ?? 'chahat';
                      const screens = getWorkScreens(androidSlug);
                      return screens.length >= 3 ? (
                        <div className="svc-pillar__mockup svc-pillar__mockup--trio">
                          <PhoneTrio
                            screens={screens}
                            name={linkedProject?.name ?? 'Android app'}
                            labels={linkedProject?.screenLabels}
                            fallbackSlug={androidSlug}
                          />
                        </div>
                      ) : screens.length > 0 ? (
                        <div className="svc-pillar__mockup">
                          <PhoneShot
                            src={screens[0]}
                            alt={`${linkedProject?.name ?? 'Android app'} screenshot`}
                            fallbackSlug={androidSlug}
                          />
                        </div>
                      ) : (
                        <div className="svc-pillar__mockup">
                          <ProjectScreen slug={androidSlug} />
                        </div>
                      );
                    })() : pillar.image ? (
                      <div className="svc-pillar__photo-wrap">
                        <Image
                          className="svc-pillar__photo"
                          src={pillar.image}
                          alt={`${pillar.title} preview`}
                          width={1200}
                          height={900}
                          sizes="(max-width: 900px) 94vw, 540px"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="svc-pillar__art">
                        <ServiceArt kind={pillar.id} />
                      </div>
                    )}
                    <figcaption className="svc-pillar__caption">
                      {isLiveShot && linkedProject
                        ? `Live client project: ${linkedProject.name}`
                        : pillar.id === 'android-applications'
                          ? linkedProject && getWorkScreens(linkedProject.slug).length > 0
                            ? `Live client project: ${linkedProject.name}`
                            : `Illustrative Android UI preview (${linkedProject?.name ?? 'Chahat'} workflow)`
                          : `Illustrative ${pillar.title.toLowerCase()} preview`}
                    </figcaption>
                  </figure>
                </article>
              );
            })}
          </div>

          <div className="svc-deep-links">
            <h2 className="label" style={{ marginBottom: 12 }}>
              Detailed service guides
            </h2>
            <div className="more-links">
              {SERVICES.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  <span>
                    <span className="label" style={{ marginRight: 10 }}>
                      {s.number}
                    </span>
                    {s.seoTitle}
                  </span>
                  <Arrow size={16} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </article>
  );
}
