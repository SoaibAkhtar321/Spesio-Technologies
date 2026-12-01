import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse, type NextRequest } from 'next/server';

export const runtime = 'nodejs';

interface EnquiryInput {
  name: string;
  email: string;
  phone: string;
  service?: string;
  budget?: string;
  message?: string;
  company?: string;
}

interface EnquiryRecord extends Omit<EnquiryInput, 'company'> {
  submittedAt: string;
  ip: string;
  userAgent: string;
}

function getFallbackPath(): { dir: string; file: string } {
  const dir = process.env.VERCEL ? '/tmp' : path.join(process.cwd(), 'data');
  return { dir, file: path.join(dir, 'enquiries-fallback.json') };
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEnquiryEmailHtml(enquiry: EnquiryRecord): string {
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:8px 12px;font-weight:bold;color:#0047ab;white-space:nowrap;vertical-align:top;">${label}</td>
      <td style="padding:8px 12px;color:#1a1a1a;">${value || '-'}</td>
    </tr>`;

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;">
    <h2 style="color:#0047ab;border-bottom:2px solid #0047ab;padding-bottom:8px;">New project enquiry: Spesio Technologies</h2>
    <table style="width:100%;border-collapse:collapse;">
      ${row('Name', escapeHtml(enquiry.name))}
      ${row('Phone', escapeHtml(enquiry.phone))}
      ${row('Email', escapeHtml(enquiry.email))}
      ${row('Service / Package', escapeHtml(enquiry.service))}
      ${row('Budget', escapeHtml(enquiry.budget))}
      ${row('Requirements', escapeHtml(enquiry.message).replace(/\n/g, '<br/>'))}
      ${row('Date &amp; Time', escapeHtml(enquiry.submittedAt))}
      ${row('IP', escapeHtml(enquiry.ip))}
      ${row('User Agent', escapeHtml(enquiry.userAgent))}
    </table>
    <p style="margin-top:16px;color:#666;font-size:12px;">Sent automatically from the Spesio Technologies website contact form.</p>
  </div>`;
}

async function saveFallbackEnquiry(enquiry: Record<string, unknown>) {
  const { dir, file } = getFallbackPath();
  await fs.mkdir(/*turbopackIgnore: true*/ dir, { recursive: true });
  let existing: unknown[] = [];
  try {
    const raw = await fs.readFile(/*turbopackIgnore: true*/ file, 'utf-8');
    const parsed = JSON.parse(raw);
    existing = Array.isArray(parsed) ? parsed : [];
  } catch {
    existing = [];
  }
  existing.push(enquiry);
  await fs.writeFile(/*turbopackIgnore: true*/ file, JSON.stringify(existing, null, 2), 'utf-8');
}

const MAX_BODY_BYTES = 32 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(value: string, maxLen: number): string {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

export async function POST(request: NextRequest) {
  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader && Number(contentLengthHeader) > MAX_BODY_BYTES) {
    return NextResponse.json(
      { success: false, message: 'Request payload is too large.' },
      { status: 413 },
    );
  }

  let rawBody = '';
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid request payload.' },
      { status: 400 },
    );
  }

  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return NextResponse.json(
      { success: false, message: 'Request payload is too large.' },
      { status: 413 },
    );
  }

  let body: Partial<EnquiryInput> = {};
  if (rawBody.trim()) {
    try {
      const parsed = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return NextResponse.json(
          { success: false, message: 'Invalid JSON request body.' },
          { status: 400 },
        );
      }
      body = parsed as Partial<EnquiryInput>;
    } catch {
      return NextResponse.json(
        { success: false, message: 'Malformed JSON request body.' },
        { status: 400 },
      );
    }
  }

  const company = typeof body.company === 'string' ? body.company.trim() : '';
  if (company) {
    // Honeypot triggered: acknowledge without forwarding or storing spam.
    return NextResponse.json(
      {
        success: true,
        message: 'Thank you. Your message has been sent and we will reply within one working day.',
      },
      { status: 200 },
    );
  }

  const rawName = typeof body.name === 'string' ? body.name : '';
  const rawEmail = typeof body.email === 'string' ? body.email : '';
  const rawPhone = typeof body.phone === 'string' ? body.phone : '';

  const name = sanitizeSingleLine(rawName, 200);
  const email = sanitizeSingleLine(rawEmail, 254);
  const phone = sanitizeSingleLine(rawPhone, 50);
  const service = typeof body.service === 'string' ? sanitizeSingleLine(body.service, 200) : '';
  const budget = typeof body.budget === 'string' ? sanitizeSingleLine(body.budget, 100) : '';
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 5000) : '';

  if (!name || !email || !phone) {
    console.warn('[contact] Rejected enquiry: missing required fields');
    return NextResponse.json(
      { success: false, message: 'Name, email, and phone are required to submit an enquiry.' },
      { status: 400 },
    );
  }

  if (!EMAIL_RE.test(email)) {
    console.warn('[contact] Rejected enquiry: invalid email format');
    return NextResponse.json(
      { success: false, message: 'Please enter a valid email address.' },
      { status: 400 },
    );
  }

  const forwardedFor = request.headers.get('x-forwarded-for');
  const ip =
    (forwardedFor ? forwardedFor.split(',')[0].trim() : '') ||
    request.headers.get('x-real-ip') ||
    'unknown';
  const userAgent = request.headers.get('user-agent') || 'unknown';

  const enquiry: EnquiryRecord = {
    name,
    email,
    phone,
    service,
    budget,
    message,
    submittedAt: new Date().toISOString(),
    ip,
    userAgent,
  };

  console.log('[contact] Received enquiry:', {
    service: enquiry.service || 'unspecified',
    hasMessage: Boolean(enquiry.message),
    submittedAt: enquiry.submittedAt,
  });

  const contactToEmail = process.env.CONTACT_TO_EMAIL || 'spesiotechnologies@gmail.com';
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL || 'Spesio Technologies <onboarding@resend.dev>';
  const resendApiKey = process.env.RESEND_API_KEY;

  let emailSent = false;

  if (resendApiKey) {
    try {
      console.log('[contact] Sending email via Resend...');
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({
          from: contactFromEmail,
          to: contactToEmail,
          reply_to: email,
          subject: `New Project Enquiry from ${name} | Spesio Technologies`,
          html: buildEnquiryEmailHtml(enquiry),
        }),
      });

      if (res.ok) {
        emailSent = true;
        console.log('[contact] Email sent successfully to', contactToEmail);
      } else {
        const errText = await res.text().catch(() => '');
        console.error('[contact] Resend API returned an error:', res.status, errText);
      }
    } catch (emailErr) {
      console.error('[contact] Email failed to send:', emailErr);
    }
  } else {
    console.warn('[contact] RESEND_API_KEY not configured, skipping email send.');
  }

  if (!emailSent) {
    try {
      await saveFallbackEnquiry({ ...enquiry, emailDeliveryFailed: true });
    } catch (fallbackErr) {
      console.error('[contact] CRITICAL: fallback storage also failed:', fallbackErr);
      return NextResponse.json(
        {
          success: false,
          message:
            'We could not process your enquiry right now. Please contact us directly on WhatsApp or call +91 89578 33269.',
        },
        { status: 500 },
      );
    }
  }

  return NextResponse.json(
    {
      success: true,
      message: `Thank you. Your message has been sent and we will reply to ${email} within one working day.`,
    },
    { status: 200 },
  );
}

function methodNotAllowed() {
  return NextResponse.json(
    { success: false, message: 'Method not allowed.' },
    { status: 405, headers: { Allow: 'POST' } },
  );
}

export {
  methodNotAllowed as GET,
  methodNotAllowed as PUT,
  methodNotAllowed as PATCH,
  methodNotAllowed as DELETE,
  methodNotAllowed as HEAD,
  methodNotAllowed as OPTIONS,
};
