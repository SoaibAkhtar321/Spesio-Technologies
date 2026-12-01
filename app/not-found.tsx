import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/ui';
import { buildRouteMetadata } from '@/lib/metadata';

export const dynamic = 'force-static';
export const metadata: Metadata = buildRouteMetadata('/404');

export default function NotFound() {
  return (
    <section className="phero" style={{ minHeight: '60vh' }}>
      <div className="wrap">
        <span className="label label--accent">Error 404</span>
        <h1 className="h1">This page could not be found</h1>
        <p className="lead">The link may be out of date, or the page may have moved. These pages might help:</p>
        <div className="more-links" style={{ marginTop: 32, maxWidth: 560 }}>
          <Link href="/">
            Home <Arrow size={16} />
          </Link>
          <Link href="/services">
            Services <Arrow size={16} />
          </Link>
          <Link href="/packages">
            Packages <Arrow size={16} />
          </Link>
          <Link href="/process">
            Process <Arrow size={16} />
          </Link>
          <Link href="/#work">
            Our work <Arrow size={16} />
          </Link>
          <Link href="/contact">
            Contact us <Arrow size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
