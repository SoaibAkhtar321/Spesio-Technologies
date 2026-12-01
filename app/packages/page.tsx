import type { Metadata } from 'next';
import { buildRouteMetadata } from '@/lib/metadata';
import { Breadcrumbs, Btn } from '@/components/ui';
import { PackagesClient } from '@/components/PackagesClient';
import { ContactSection } from '@/components/ContactSection';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';
export const metadata: Metadata = buildRouteMetadata('/packages');

export default function PackagesPage() {
  return (
    <article>
      <JsonLd routePath="/packages" />
      <header className="phero">
        <div className="wrap">
          <Breadcrumbs items={[['Home', '/'], ['Packages']]} />
          <span className="label label--accent">Packages</span>
          <h1 className="h1">Website &amp; Android app packages built around clear scope.</h1>
          <p className="lead">
            Every tier defines deliverables, what you provide, what Spesio handles, and full source code handover. Free maintenance and support are included for up to 3 months.
          </p>
          <div className="phero__ctas">
            <Btn href="#contact">Discuss Your Project</Btn>
            <Btn href="/process" variant="outline">
              See our 4-step process
            </Btn>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <PackagesClient />

          <div className="pkg-guide">
            <div className="sec-head" style={{ marginBottom: 24 }}>
              <span className="label label--accent">Choosing a tier</span>
              <h2 className="h2">How to decide which package fits best</h2>
              <p className="lead">
                You do not have to guess. Share what you need today, and we recommend the right tier or phased roadmap before writing a proposal.
              </p>
            </div>
            <div className="pkg-guide__grid">
              <div>
                <h3>Bronze</h3>
                <p className="muted">Best when you need a credible digital presence quickly with core pages and direct contact channels.</p>
              </div>
              <div>
                <h3>Silver</h3>
                <p className="muted">Best when you showcase a structured service or product catalogue and take direct WhatsApp or email enquiries.</p>
              </div>
              <div>
                <h3>Gold</h3>
                <p className="muted">Best when your team wants to manage products, orders, users or enquiries directly inside an admin panel.</p>
              </div>
              <div>
                <h3>Diamond</h3>
                <p className="muted">Best when you run full online commerce with Razorpay checkout, inventory, finance reports or ERP workflows.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ContactSection />
    </article>
  );
}
