'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Mail, MapPin, PhoneCall } from 'lucide-react';
import { CONTACT, SITE } from '@/src/content/site';
import { Arrow } from './ui';

export function ContactSection({ initialPackage }: { initialPackage?: { kind: string; name: string } | null }) {
  const [service, setService] = useState<string>(() =>
    initialPackage ? (initialPackage.kind === 'android' ? 'Android app' : 'Website') : CONTACT.services[0],
  );
  const [pkg, setPkg] = useState(() =>
    initialPackage ? `${initialPackage.name} ${initialPackage.kind === 'android' ? 'Android app' : 'website'} package` : '',
  );
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ kind: string; name: string }>).detail;
      setPkg(`${d.name} ${d.kind === 'android' ? 'Android app' : 'website'} package`);
      setService(d.kind === 'android' ? 'Android app' : 'Website');
    };
    window.addEventListener('spesio:package', on);
    return () => window.removeEventListener('spesio:package', on);
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get('company')) return; // spam trap
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const message = String(fd.get('message') || '').trim();

    if (!name || !email || !phone) {
      setStatus('err');
      setMsg('Please fill in your name, email address and phone or WhatsApp number.');
      return;
    }

    setStatus('sending');
    setMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          service: pkg ? `${service} (${pkg})` : service,
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message);
      setStatus('ok');
      setMsg('Thank you. Your message has been sent and we will reply within one working day.');
      form.reset();
    } catch (err) {
      setStatus('err');
      setMsg(
        (err as Error)?.message ||
          `Your message could not be sent. Please email ${SITE.email} or WhatsApp ${SITE.phone}.`,
      );
    }
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div>
          <span className="label label--accent">Get in touch</span>
          <h2 id="contact-title" className="h2" style={{ marginTop: 14 }}>
            Discuss your <em>project with us.</em>
          </h2>
          <p className="lead" style={{ marginTop: 14 }}>
            Share what you are building. Based in Uttar Pradesh, we work with businesses across Delhi NCR and all over India, and reply within one working day.
          </p>
          <div className="channels">
            <a className="channel channel--email" href={`mailto:${SITE.email}`}>
              <span className="channel__icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <span className="channel__text">
                <span className="label">Email</span>
                <b>{SITE.email}</b>
              </span>
            </a>
            <a className="channel channel--phone" href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer">
              <span className="channel__icon" aria-hidden="true">
                <PhoneCall size={18} />
              </span>
              <span className="channel__text">
                <span className="label">Phone and WhatsApp</span>
                <b>{SITE.phone}</b>
              </span>
            </a>
            <div className="channel channel--loc">
              <span className="channel__icon" aria-hidden="true">
                <MapPin size={18} />
              </span>
              <span className="channel__text">
                <span className="label">Location and hours</span>
                <b>{SITE.location}</b>
                <span className="muted" style={{ fontSize: 14.5 }}>
                  {SITE.hours}
                </span>
              </span>
            </div>
          </div>
        </div>

        <form className="form" onSubmit={submit}>
          <div className="form__row">
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input id="f-name" name="name" required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" required autoComplete="email" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-phone">Phone or WhatsApp</label>
            <input id="f-phone" name="phone" type="tel" required autoComplete="tel" />
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="f-company">Company</label>
            <input id="f-company" name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <fieldset className="fgroup">
            <legend className="fgroup__legend">What do you need?</legend>
            <div className="chips">
              {CONTACT.services.map((s) => (
                <button
                  type="button"
                  key={s}
                  className="chip"
                  aria-pressed={service === s}
                  onClick={() => setService(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
          {pkg && (
            <p className="label">
              Selected: {pkg}.{' '}
              <button type="button" className="tlink" style={{ fontSize: 12 }} onClick={() => setPkg('')}>
                Remove
              </button>
            </p>
          )}
          <div className="field">
            <label htmlFor="f-msg">Tell us about your project</label>
            <textarea id="f-msg" name="message" rows={4} />
          </div>
          <div className="form__foot">
            <button type="submit" className="btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending' : 'Start a Project'}
              <Arrow />
            </button>
            <span className="faint" style={{ fontSize: 14 }}>
              See our{' '}
              <Link className="tlink" href="/privacy-policy" style={{ fontSize: 14 }}>
                privacy policy
              </Link>
              .
            </span>
          </div>
          {status === 'ok' && (
            <p className="fmsg ok" role="status">
              {msg}
            </p>
          )}
          {status === 'err' && (
            <p className="fmsg err" role="alert">
              {msg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
