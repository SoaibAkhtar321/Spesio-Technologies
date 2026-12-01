import type { Metadata } from 'next';
import { SITE } from '@/src/content/site';
import { buildRouteMetadata } from '@/lib/metadata';
import { Breadcrumbs, Btn } from '@/components/ui';
import { ContactSection } from '@/components/ContactSection';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-static';
export const metadata: Metadata = buildRouteMetadata('/contact');

export default function ContactPage() {
  return (
    <article>
      <JsonLd routePath="/contact" />
      <header className="phero">
        <div className="wrap">
          <Breadcrumbs items={[['Home', '/'], ['Contact']]} />
          <span className="label label--accent">Contact</span>
          <h1 className="h1">Contact Spesio Technologies</h1>
          <p className="lead">
            Email, WhatsApp or the form below. We reply within one working day, {SITE.hours}.
          </p>
          <div className="phero__ctas">
            <Btn href={SITE.whatsappHref} external>
              WhatsApp us
            </Btn>
            <Btn href={`mailto:${SITE.email}`} external variant="outline">
              Email us
            </Btn>
          </div>
        </div>
      </header>
      <ContactSection />
    </article>
  );
}
