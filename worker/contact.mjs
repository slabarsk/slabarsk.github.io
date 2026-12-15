const siteOrigin = 'https://slabarsk.github.io';

const siteName = 'Sıla Barışık · Portfolyo';

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function contactMail(data, sender) {
  const mailbox = sender.match(/<([^<>]+)>$/)?.[1] ?? sender.trim();
  const name = data.name.trim();
  const subject = data.subject.trim();
  const message = data.message.trim();
  const html = `<html lang="tr"><body style="margin:0;padding:20px;background:#f5f4f1;font:16px/1.6 Arial,sans-serif;color:#242329">
    <div style="max-width:560px;margin:auto;background:white;border:1px solid #dedbd6;border-radius:12px;overflow:hidden">
      <div style="background:#302b42;color:white;padding:18px 24px"><strong>${siteName}</strong><br>
        <span style="color:#e1dcea;font-size:14px">slabarsk.github.io · İletişim formu</span></div>
      <div style="padding:24px;overflow-wrap:anywhere"><strong>Konu</strong><h1 style="margin:0 0 16px;font-size:22px">${escapeHtml(subject)}</h1>
        <p style="margin:0;color:#55505e"><strong>Gönderen</strong><br>${escapeHtml(name)}</p>
        <p style="margin:12px 0 0;color:#55505e"><strong>E-posta adresi</strong><br>${escapeHtml(data.email)}</p>
        <div style="margin-top:20px;border-top:1px solid #dedbd6;padding-top:20px"><strong>Mesaj</strong><br>${escapeHtml(message).replace(/\r\n|\r|\n/g, '<br>')}</div>
      </div></div></body></html>`;
  return {
    from: `${siteName} <${mailbox}>`, reply_to: data.email,
    subject: `[${siteName}] ${subject}`,
    text: [siteName, siteOrigin + ' · İletişim formu', '', `Konu: ${subject}`, `Gönderen: ${name}`, `E-posta adresi: ${data.email}`, '', 'Mesaj:', message].join('\n'),
    html
  };
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/contact') return new Response(null, { status: 404 });
    if (request.headers.get('Origin') !== siteOrigin) return new Response(null, { status: 403 });
    const headers = {
      'Access-Control-Allow-Origin': siteOrigin,
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store'
    };
    const respond = status => new Response(null, { status, headers });
    if (request.method === 'OPTIONS') return respond(204);
    if (request.method !== 'POST') return respond(405);
    if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return respond(415);
    const data = await request.json().catch(() => null);
    const limits = { name: 100, email: 254, subject: 180, message: 3000 };
    for (const [key, limit] of Object.entries(limits)) {
      if (typeof data?.[key] !== 'string' || !data[key].trim() || data[key].length > limit) return respond(400);
    }
    if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(data.email) || /[\r\n]/.test(data.subject)) return respond(400);
    if (!env.RESEND_API_KEY || !env.CONTACT_FROM) return respond(503);
    const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
    if (!success) return respond(429);
    try {
      const result = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...contactMail(data, env.CONTACT_FROM), to: ['silabarisik@gmail.com']
        })
      });
      return respond(result.ok && (await result.json()).id ? 204 : 502);
    } catch {
      return respond(502);
    }
  }
};
