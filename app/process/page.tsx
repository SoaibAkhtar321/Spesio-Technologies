import type { Metadata } from 'next';
import Link from 'next/link';
import { DELIVERY, PHASED_NOTE, PROCESS_STEPS } from '@/src/content/site';
import { buildRouteMetadata } from '@/lib/metadata';
import { Arrow, Breadcrumbs, Btn } from '@/components/ui';
import { ContactSection } from '@/components/ContactSection';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';
export const metadata: Metadata = buildRouteMetadata('/process');

export default function ProcessPage() {
  return (
    <article>
      <JsonLd routePath="/process" />
      <header className="phero">
        <div className="wrap">
          <Breadcrumbs items={[['Home', '/'], ['Process']]} />
          <span className="label label--accent">How we work</span>
          <h1 className="h1">Four steps from written scope to launch &amp; support.</h1>
          <p className="lead">
            Every project follows the same structured workflow: clear written scope first, direct access to the engineer, shared preview builds, full handover, and up to 3 months of free support.
          </p>
          <div className="phero__ctas">
            <Btn href="#contact">Start a Project</Btn>
            <Btn href="/packages" variant="outline">
              Explore packages
            </Btn>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <ol className="proc-steps">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="proc-step" data-rv="">
                <div className="proc-step__head">
                  <span className="tstep__dot">{step.number}</span>
                  <div>
                    <span className="label">{step.duration}</span>
                    <h2 className="h2" style={{ marginTop: 4 }}>
                      {step.title}
                    </h2>
                  </div>
                </div>

                <p className="lead">{step.summary}</p>

                <div className="proc-step__cols">
                  <div>
                    <h3 className="label">What Spesio handles</h3>
                    <ul className="ticks">
                      {step.spesioHandles.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="label">What you provide</h3>
                    <ul className="pkg-resp__list">
                      {step.clientProvides.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="proc-step__outcome">
                  <span className="label label--accent">Outcome</span>
                  <span>{step.outcome}</span>
                </p>
              </li>
            ))}
          </ol>

          <div className="support-box" data-rv="">
            <div>
              <span className="label label--accent">Post-launch policy</span>
              <h2 className="h3" style={{ marginTop: 6 }}>
                Up to 3 months of free maintenance &amp; support
              </h2>
              <p className="muted" style={{ marginTop: 8 }}>
                {PHASED_NOTE}
              </p>
              <div style={{ marginTop: 14 }}>
                <Link className="tlink" href="/support-and-maintenance-policy">
                  Read full support &amp; maintenance policy <Arrow />
                </Link>
              </div>
            </div>
          </div>

          <div className="handover" style={{ marginTop: 'clamp(36px, 4vw, 56px)' }}>
            <span className="label label--accent">Handover</span>
            <h2 className="h2" style={{ marginTop: 8 }}>
              {DELIVERY.heading}
            </h2>
            <ul className="handover__list">
              {DELIVERY.items.map((item) => (
                <li key={item.title}>
                  <b>{item.title}</b>
                  <span className="muted">{item.line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactSection />
    </article>
  );
}
