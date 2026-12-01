import { NextResponse } from 'next/server';
import { AREAS, AREA_GROUPS, AREAS_PATH } from '@/src/content/guides';
import {
  ABOUT,
  DELIVERY,
  FAQS,
  HERO,
  PACKAGES,
  PHASED_NOTE,
  PRINCIPLES,
  PROCESS,
  PROJECTS,
  SCALE,
  SERVICES,
  SITE,
  STACK_GROUPS,
  STUDIO,
  isPlaceholder,
} from '@/src/content/site';

export const dynamic = 'force-static';

export function GET() {
  const full = `# ${SITE.name}: full reference

${HERO.headline}
${HERO.sub}

${STUDIO.heading}
${STUDIO.body.join(' ')}

## About
${ABOUT.intro}
${ABOUT.story.join(' ')}
${ABOUT.team}

## Company
- Name: ${SITE.name}
- Type: Web and app development studio (web, Android, AI)
- Business type: ${SITE.legal.entity}${isPlaceholder(SITE.legal.udyam) ? '' : `, Udyam registration ${SITE.legal.udyam}`}
- Founded: ${SITE.foundingYear}
- Founder: ${SITE.founder.name}, ${SITE.founder.role}
- Location: ${SITE.location}; serves clients across India and internationally (remote)
- Email: ${SITE.email}
- Phone / WhatsApp: ${SITE.phone}
- Hours: ${SITE.hours}
- Website: ${SITE.url}/

## Services
${SERVICES.map((s) => `### ${s.seoTitle}\n${s.description}\nCapabilities: ${s.capabilities.join(', ')}.\nTechnology: ${s.stack.join(', ')}.\nDeliverables: ${s.deliverables.join('; ')}.\nURL: ${SITE.url}/services/${s.slug}\n${s.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n')}`).join('\n\n')}

## Case studies
${PROJECTS.map((p) => `### ${p.name} (${p.category})\n${p.overview}\nChallenge: ${p.challenge}\nBuilt: ${p.capabilities.join('; ')}.\nStack: ${p.stack.join(', ')}.${p.liveUrl ? `\nLive: ${p.liveUrl}` : ''}${p.playStoreUrl ? `\nGoogle Play: ${p.playStoreUrl}` : ''}\nURL: ${SITE.url}/work/${p.slug}`).join('\n\n')}

## Technology stack
${STACK_GROUPS.map((g) => `- ${g.title}: ${g.items.join(', ')}. ${g.line}`).join('\n')}

## How we work
${PROCESS.map((s) => `${s.number}. ${s.title} (${s.duration}): ${s.line}`).join('\n')}
${PHASED_NOTE}

## Architecture and scalability
${SCALE.intro}
${SCALE.options.map((o) => `- ${o.title} (${o.tools}): ${o.line}`).join('\n')}

## Delivery and support
${DELIVERY.items.map((d) => `- ${d.title}: ${d.line}`).join('\n')}

## Principles
${PRINCIPLES.map((p) => `- ${p.title}: ${p.line}`).join('\n')}

## Packages (scope; pricing on request)
Websites: ${PACKAGES.website.map((t) => `${t.name} (${t.features.join(', ')})`).join('; ')}.
Android apps: ${PACKAGES.android.map((t) => `${t.name} (${t.features.join(', ')})`).join('; ')}.

## Areas we serve
${AREAS.answer}
Cities: ${AREA_GROUPS.map((g) => `${g.region}: ${g.cities.join(', ')}`).join('; ')}.
URL: ${SITE.url}${AREAS_PATH}

## FAQ
${FAQS.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}
`;

  return new NextResponse(full, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
