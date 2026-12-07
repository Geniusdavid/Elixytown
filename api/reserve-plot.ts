import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,63}$/;

const MAX_BODY_BYTES = 16 * 1024;
const IP_WINDOW_MS = 15 * 60 * 1000;
const IP_MAX_REQUESTS = 5;
const EMAIL_COOLDOWN_MS = 60 * 1000;

const ipRequests = new Map<string, number[]>();
const recentEmailSentAt = new Map<string, number>();

type VercelRequest = IncomingMessage & {
  body?: unknown;
};

function sendJson(
  res: ServerResponse,
  statusCode: number,
  payload: Record<string, unknown>,
  extraHeaders?: Record<string, string>
) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (extraHeaders) {
    for (const [key, value] of Object.entries(extraHeaders)) {
      res.setHeader(key, value);
    }
  }
  res.end(JSON.stringify(payload));
}

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isIpRateLimited(ip: string, now: number): boolean {
  if (ipRequests.size > 5000) {
    ipRequests.clear();
  }
  const existing = ipRequests.get(ip) ?? [];
  const withinWindow = existing.filter((ts) => now - ts < IP_WINDOW_MS);
  if (withinWindow.length >= IP_MAX_REQUESTS) {
    ipRequests.set(ip, withinWindow);
    return true;
  }
  withinWindow.push(now);
  ipRequests.set(ip, withinWindow);
  return false;
}

function isEmailOnCooldown(email: string, now: number): boolean {
  if (recentEmailSentAt.size > 5000) {
    recentEmailSentAt.clear();
  }
  const lastSent = recentEmailSentAt.get(email);
  return lastSent !== undefined && now - lastSent < EMAIL_COOLDOWN_MS;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildConfirmationEmail(recipientEmail: string) {
  const safeEmail = escapeHtml(recipientEmail);
  const subject = 'Your Greenfield Plot Reservation — Elixy Town';

  const text = [
    'Welcome to Elixy Town!',
    '',
    `Your Greenfield prototype waitlist plot has been reserved for ${recipientEmail}.`,
    '',
    'Arrive in Greenfield with a modest homestead. Farm, craft, trade with Elixel coins, and explore Wildwood, Harbor Bay, and Stonehill—all straight from your browser.',
    '',
    'We invite early settlers in small waves to test multiplayer movement, farming, crafting, and town life.',
    '',
    'No spam—only playable prototype invites.',
    'Elixy Town',
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#1A1C1A;color:#F3F5EC;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background-color:#242624;border:1px solid #6B854A;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="height:4px;background-color:#F27D16;font-size:0;line-height:0;">&nbsp;</td>
      </tr>
      <tr>
        <td style="padding:28px 28px 24px 28px;">
          <p style="margin:0 0 8px 0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#FF9D42;font-weight:bold;">
            Greenfield Prototype Waitlist
          </p>
          <h1 style="margin:0 0 14px 0;font-size:24px;line-height:1.25;color:#F3F5EC;">
            Welcome to Elixy Town
          </h1>
          <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#D4DDD0;">
            Your plot reservation is confirmed for <strong style="color:#F3F5EC;">${safeEmail}</strong>.
          </p>
          <p style="margin:0 0 18px 0;font-size:15px;line-height:1.6;color:#D4DDD0;">
            Arrive in Greenfield with a modest homestead. Farm, craft, trade with Elixel coins, and explore Wildwood, Harbor Bay, and Stonehill—all straight from your browser.
          </p>
          <div style="padding:14px 16px;background-color:#264A31;border:1px solid #6B854A;border-radius:8px;margin-bottom:18px;">
            <p style="margin:0;font-size:14px;line-height:1.5;color:#F3F5EC;">
              Early settlers are invited in small waves to test multiplayer movement, farming, crafting, and town life.
            </p>
          </div>
          <p style="margin:0;font-size:12px;color:#BFC7B9;">
            No spam—only playable prototype invites.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

async function readJsonBody(req: VercelRequest): Promise<Record<string, unknown> | null> {
  if (req.body !== undefined) {
    if (typeof req.body === 'object' && req.body !== null && !Array.isArray(req.body)) {
      return req.body as Record<string, unknown>;
    }
    if (typeof req.body === 'string') {
      try {
        const parsed: unknown = JSON.parse(req.body);
        return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
          ? (parsed as Record<string, unknown>)
          : null;
      } catch {
        return null;
      }
    }
    return null;
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(buf);
  }

  if (chunks.length === 0) return null;

  try {
    const parsed: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

async function sendViaResend(recipientEmail: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured');
  }

  const fromAddress =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    process.env.SMTP_FROM?.trim() ||
    'Elixy Town <onboarding@resend.dev>';

  const { subject, text, html } = buildConfirmationEmail(recipientEmail);

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [recipientEmail],
      subject,
      text,
      html,
    }),
  });

  if (!response.ok) {
    let providerMessage = `Resend API error (${response.status})`;
    try {
      const payload = (await response.json()) as { message?: string };
      if (payload?.message) {
        providerMessage = payload.message;
      }
    } catch {
      // Ignore JSON parse errors on error responses
    }
    throw new Error(providerMessage);
  }
}

async function sendViaSmtp(recipientEmail: string): Promise<void> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) {
    throw new Error('SMTP credentials are not configured');
  }

  const port = Number(process.env.SMTP_PORT) || 587;
  const secure =
    process.env.SMTP_SECURE === 'true' ||
    (process.env.SMTP_SECURE !== 'false' && port === 465);

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });

  const fromAddress =
    process.env.SMTP_FROM?.trim() || `Elixy Town <${user}>`;
  const { subject, text, html } = buildConfirmationEmail(recipientEmail);

  await transporter.sendMail({
    from: fromAddress,
    to: recipientEmail,
    subject,
    text,
    html,
  });
}

function hasConfiguredTransport(): 'resend' | 'smtp' | null {
  if (process.env.RESEND_API_KEY?.trim()) {
    return 'resend';
  }
  if (
    process.env.SMTP_HOST?.trim() &&
    process.env.SMTP_USER?.trim() &&
    process.env.SMTP_PASS?.trim()
  ) {
    return 'smtp';
  }
  return null;
}

export default async function handler(req: VercelRequest, res: ServerResponse) {
  if (req.method !== 'POST') {
    sendJson(
      res,
      405,
      { ok: false, error: 'Method not allowed.' },
      { Allow: 'POST' }
    );
    return;
  }

  let body: Record<string, unknown> | null;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { ok: false, error: 'Request payload is too large.' });
      return;
    }
    sendJson(res, 400, { ok: false, error: 'Invalid request body.' });
    return;
  }

  const rawEmail = body?.email;
  if (typeof rawEmail !== 'string') {
    sendJson(res, 400, {
      ok: false,
      error: 'Please enter a valid email address.',
    });
    return;
  }

  const normalizedEmail = rawEmail.trim().toLowerCase();
  if (
    !normalizedEmail ||
    normalizedEmail.length > 254 ||
    /[\r\n]/.test(normalizedEmail) ||
    !EMAIL_PATTERN.test(normalizedEmail)
  ) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please enter a valid email address (for example, settler@elixytown.gg).',
    });
    return;
  }

  const transport = hasConfiguredTransport();
  if (!transport) {
    sendJson(res, 503, {
      ok: false,
      code: 'EMAIL_NOT_CONFIGURED',
      error:
        'Email delivery is not configured on the server yet. Add RESEND_API_KEY or SMTP credentials (SMTP_HOST, SMTP_USER, SMTP_PASS) in Environment Variables.',
    });
    return;
  }

  const now = Date.now();
  const clientIp = getClientIp(req);
  if (isIpRateLimited(clientIp, now)) {
    sendJson(res, 429, {
      ok: false,
      error: 'Too many reservation attempts. Please wait a few minutes and try again.',
    });
    return;
  }

  if (isEmailOnCooldown(normalizedEmail, now)) {
    sendJson(res, 429, {
      ok: false,
      error: 'A confirmation email was just sent to this address. Please check your inbox or wait a minute.',
    });
    return;
  }

  try {
    if (transport === 'resend') {
      await sendViaResend(normalizedEmail);
    } else {
      await sendViaSmtp(normalizedEmail);
    }
    recentEmailSentAt.set(normalizedEmail, now);
    sendJson(res, 200, {
      ok: true,
      email: normalizedEmail,
      sent: true,
    });
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Unable to send email';
    console.error('[reserve-plot] Email delivery failed:', detail);
    sendJson(res, 502, {
      ok: false,
      error: `Could not deliver email right now (${detail}). Please verify your mail provider settings and try again.`,
    });
  }
}
