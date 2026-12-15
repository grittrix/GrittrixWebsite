// Email content for the team notification and the sender's confirmation.
import type { Lead } from './schema';
import { BUDGET_OPTIONS, SERVICE_OPTIONS, TIMELINE_OPTIONS, labelFor } from './schema';
import { jobs } from '@/lib/content';
import { site } from '@/lib/site';
import { EMAIL_LOGO_CID } from './email-logo';

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

const TYPE_LABEL: Record<Lead['type'], string> = {
  contact: 'Contact message',
  consultation: 'Consultation request',
  demo: 'Demo request',
  estimate: 'Project estimate',
  job: 'Job application',
};

export function leadRows(lead: Lead): [string, string][] {
  const rows: [string, string][] = [
    ['Type', TYPE_LABEL[lead.type]],
    ['Name', lead.name],
    ['Email', lead.email],
  ];
  if (lead.phone) rows.push(['Phone', lead.phone]);
  if (lead.company) rows.push(['Company', lead.company]);
  if (lead.type === 'estimate') {
    rows.push(['Needs', lead.services.map((s) => labelFor(SERVICE_OPTIONS, s)).join(', ')]);
    rows.push(['Budget', labelFor(BUDGET_OPTIONS, lead.budget)]);
    rows.push(['Timeline', labelFor(TIMELINE_OPTIONS, lead.timeline)]);
  }
  if ((lead.type === 'contact' || lead.type === 'consultation' || lead.type === 'demo') && lead.service) {
    rows.push(['Service', lead.service]);
  }
  if (lead.type === 'job') {
    rows.push(['Role', jobs.find((j) => j.id === lead.jobId)?.title ?? lead.jobId]);
    if (lead.portfolioUrl) rows.push(['CV / portfolio', lead.portfolioUrl]);
  }
  if (lead.message) rows.push(['Message', lead.message]);
  // Where the lead came from.
  if (lead.sourcePage) rows.push(['Sent from', `${site.url}${lead.sourcePage}`]);
  if (lead.landingPage && lead.landingPage !== lead.sourcePage) rows.push(['First page', `${site.url}${lead.landingPage}`]);
  if (lead.referrer) rows.push(['Referrer', lead.referrer]);
  const utm = Object.entries(lead.utm ?? {}).map(([k, v]) => `${k}=${v}`).join(', ');
  if (utm) rows.push(['Campaign', utm]);
  rows.push(['Received', new Date().toLocaleString('en-GB', { timeZone: 'Africa/Kampala', dateStyle: 'medium', timeStyle: 'short' }) + ' (Kampala)']);
  return rows;
}

function layout(inner: string) {
  return `<!doctype html><html><body style="margin:0;background:#F5EFE0;font-family:Arial,Helvetica,sans-serif;color:#0A0A0A">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" style="max-width:560px;background:#ffffff;border-radius:16px" cellpadding="0" cellspacing="0">
<tr><td style="background:#0A0A0A;border-radius:16px 16px 0 0;padding:20px 28px;color:#F5EFE0;font-size:20px;font-weight:bold">
<a href="${site.url}" style="text-decoration:none;color:#F5EFE0"><img src="cid:${EMAIL_LOGO_CID}" width="131" height="52" alt="Grittrix" style="display:block;border:0;outline:none;height:52px;width:131px;color:#F5EFE0;font-size:20px;font-weight:bold"></a></td></tr>
<tr><td style="padding:28px">${inner}</td></tr>
<tr><td style="padding:0 28px 28px;font-size:12px;color:#57534E">${escapeHtml(site.legalName)} · ${escapeHtml(site.city)}, ${escapeHtml(site.country)} · ${escapeHtml(site.email)} · ${escapeHtml(site.phone)}</td></tr>
</table></td></tr></table></body></html>`;
}

export function teamEmail(lead: Lead) {
  const rows = leadRows(lead);
  const html = layout(
    `<h1 style="margin:0 0 16px;font-size:20px">New ${escapeHtml(TYPE_LABEL[lead.type].toLowerCase())}</h1>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-size:14px">${rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px 12px 8px 0;color:#57534E;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:8px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
      )
      .join('')}</table>
<p style="margin:20px 0 0;font-size:14px">Reply to this email to answer ${escapeHtml(lead.name)} directly.</p>`
  );
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  return { subject: `${TYPE_LABEL[lead.type]}: ${lead.name}`, html, text };
}

export function confirmationEmail(lead: Lead) {
  const first = lead.name.split(/\s+/)[0];
  const what = lead.type === 'job' ? 'your application' : lead.type === 'estimate' ? 'your project details' : 'your message';
  const reply = site.responseTime ? ` We reply ${site.responseTime}.` : '';
  const html = layout(
    `<h1 style="margin:0 0 16px;font-size:20px">Thanks, ${escapeHtml(first)}. We have ${escapeHtml(what)}.</h1>
<p style="font-size:15px;line-height:1.6;margin:0 0 16px">A member of the Grittrix team will get back to you at this email address.${escapeHtml(reply)}</p>
<p style="font-size:15px;line-height:1.6;margin:0 0 24px">Need us sooner? Message us on WhatsApp.</p>
<a href="${site.whatsapp}" style="display:inline-block;background:#FF6B1A;color:#0A0A0A;font-weight:bold;text-decoration:none;padding:12px 20px;border-radius:10px">Chat on WhatsApp</a>
<p style="font-size:13px;color:#57534E;margin:28px 0 0">For your records, here is what you sent:</p>
<p style="font-size:13px;color:#57534E;white-space:pre-wrap;margin:8px 0 0">${escapeHtml(leadRows(lead).map(([k, v]) => `${k}: ${v}`).join('\n'))}</p>`
  );
  const text = `Thanks, ${first}. We have ${what}. A member of the Grittrix team will get back to you at this email address.${reply}\n\nNeed us sooner? WhatsApp: ${site.whatsapp}\n\n— ${site.legalName}, ${site.city}, ${site.country}`;
  return { subject: 'We received your message | Grittrix', html, text };
}
