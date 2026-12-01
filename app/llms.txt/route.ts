import { NextResponse } from 'next/server';
import { AREAS_PATH } from '@/src/content/guides';
import { LEGAL, PROJECTS, SERVICES, SITE, STACK_GROUPS, isPlaceholder } from '@/src/content/site';

export const dynamic = 'force-static';

export function GET() {
  const llms = `# ${SITE.name}

> ${SITE.name} is a web design and development studio in ${SITE.location}, founded in ${SITE.foundingYear} by ${SITE.founder.name}. It designs and builds business websites, web applications, e-commerce stores, native Android apps, custom software (dashboards, ERP, CRM) and AI integrations (chatbots, document processing, workflow automation) for clients across India and worldwide.

Key facts:
- Founder: ${SITE.founder.name} (${SITE.founder.role}); clients work directly with the engineer building their product.
- Delivery: phased (launch early, add features step by step); full source code, server access and documentation handed over on full payment.
- Support: free maintenance and support are included for up to 3 months after launch; paid support plans after that.
- Architecture: serverless (Supabase or Firebase) for fast launches; VPS with Docker or AWS for larger custom systems.
- Stack: ${STACK_GROUPS.map((g) => `${g.title}: ${g.items.join(', ')}`).join('; ')}.
- Business type: ${SITE.legal.entity}${isPlaceholder(SITE.legal.udyam) ? '' : `, Udyam registration ${SITE.legal.udyam}`}.
- Contact: ${SITE.email} · ${SITE.phone} (call / WhatsApp) · ${SITE.hours}

## Services
- [All services overview](${SITE.url}/services)
${SERVICES.map((s) => `- [${s.seoTitle}](${SITE.url}/services/${s.slug}): ${s.line}`).join('\n')}

## Selected work
${PROJECTS.map((p) => `- [${p.name}](${SITE.url}/work/${p.slug}): ${p.type} for ${p.category.toLowerCase()}. ${p.summary}`).join('\n')}

## Company pages
- [Packages](${SITE.url}/packages): compare Bronze, Silver, Gold and Diamond scopes
- [Process](${SITE.url}/process): four-step delivery from written scope to launch and support
- [About](${SITE.url}/about)
- [Areas we serve](${SITE.url}${AREAS_PATH}): Uttar Pradesh, Delhi NCR and all over India (remote)
- [Contact](${SITE.url}/contact)
${LEGAL.map((l) => `- [${l.title}](${SITE.url}/${l.slug})`).join('\n')}

## More
- [Full details for LLMs](${SITE.url}/llms-full.txt)
- [Contact form](${SITE.url}/contact)
`;

  return new NextResponse(llms, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
