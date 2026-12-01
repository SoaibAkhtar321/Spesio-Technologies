'use client';

import { useState } from 'react';
import { FAQS, SITE } from '@/src/content/site';

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq">
        <div className="sec-head" style={{ marginBottom: 0 }}>
          <span className="label label--accent">FAQ</span>
          <h2 id="faq-title" className="h2">
            Frequently asked <em>questions.</em>
          </h2>
          <p className="lead">
            Have another question? Message us on{' '}
            <a className="tlink" href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            .
          </p>
        </div>
        <div>
          {FAQS.map((f, i) => (
            <div className={`qa${open === i ? ' open' : ''}`} key={f.question}>
              <h3 style={{ margin: 0 }}>
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`faq-${i}`}
                  id={`faq-q-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  {f.question}
                  <span className="qa__icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="qa__a" id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                <div>
                  <p>{f.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
