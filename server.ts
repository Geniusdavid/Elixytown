import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,63}$/;

// In-memory rate limits (per IP and per target email)
const IP_WINDOW_MS = 15 * 60 * 1000;
const IP_MAX_REQUESTS = 5;
const EMAIL_COOLDOWN_MS = 60 * 1000;

const ipRequests = new Map<string, number[]>();
const recentEmailSentAt = new Map<string, number>();

function isIpRateLimited(ip: string, now: number): boolean {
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
  const lastSent = recentEmailSentAt.get(email);
  if (lastSent !== undefined && now - lastSent < EMAIL_COOLDOWN_MS) {
    return true;
  }
  return false;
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
  const baseUrl = (process.env.SITE_URL || 'https://elixytown.xyz').replace(/\/+$/, '');
  const bgImageUrl = `${baseUrl}/assets/settler-sprite.png`;
  const subject = 'Elixy Town Waitlist - Welcome to Elixy Town';

  const text = [
    'Elixy Town Waitlist',
    'Welcome to Elixy Town',
    '',
    `Your Greenfield prototype waitlist plot has been reserved for ${recipientEmail}.`,
    '',
    'Arrive in Greenfield with a modest homestead. Farm, craft, trade with Elixel coins, and explore Wildwood, Harbor Bay, and Stonehill - all straight from your browser.',
    '',
    'Early settlers are invited in small waves to test multiplayer movement, farming, crafting, and town life.',
    '',
    'No spam - only playable prototype invites.',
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
        <td background="${bgImageUrl}" style="background-color:#242624;background-image:url('${bgImageUrl}');background-repeat:no-repeat;background-position:right 14px bottom 8px;background-size:185px auto;">
          <div style="padding:28px 28px 26px 28px;background-color:rgba(26,28,26,0.74);">
            <p style="margin:0 0 8px 0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#FF9D42;font-weight:bold;">
              Elixy Town Waitlist
            </p>
            <h1 style="margin:0 0 14px 0;font-size:24px;line-height:1.25;color:#F3F5EC;">
              Welcome to Elixy Town
            </h1>
            <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#D4DDD0;">
              Your plot reservation is confirmed for <strong style="color:#F3F5EC;">${safeEmail}</strong>.
            </p>
            <p style="margin:0 0 18px 0;font-size:15px;line-height:1.6;color:#D4DDD0;">
              Arrive in Greenfield with a modest homestead. Farm, craft, trade with Elixel coins, and explore Wildwood, Harbor Bay, and Stonehill - all straight from your browser.
            </p>
            <div style="padding:14px 16px;background-color:rgba(38,74,49,0.88);border:1px solid #6B854A;border-radius:8px;">
              <p style="margin:0;font-size:14px;line-height:1.5;color:#F3F5EC;">
                Early settlers are invited in small waves to test multiplayer movement, farming, crafting, and town life.
              </p>
            </div>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

function buildLegacyConfirmationEmail(recipientEmail: string) {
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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/reserve-plot', async (req: Request, res: Response) => {
    const rawEmail = (req.body as { email?: unknown } | undefined)?.email;
    if (typeof rawEmail !== 'string') {
      res.status(400).json({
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
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid email address (for example, settler@elixytown.gg).',
      });
      return;
    }

    const transport = hasConfiguredTransport();
    if (!transport) {
      res.status(503).json({
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error:
          'Email delivery is not configured on the server yet. Add RESEND_API_KEY or SMTP credentials (SMTP_HOST, SMTP_USER, SMTP_PASS) in Secrets.',
      });
      return;
    }

    const now = Date.now();
    const clientIp = req.ip || 'unknown';
    if (isIpRateLimited(clientIp, now)) {
      res.status(429).json({
        ok: false,
        error: 'Too many reservation attempts. Please wait a few minutes and try again.',
      });
      return;
    }

    if (isEmailOnCooldown(normalizedEmail, now)) {
      res.status(429).json({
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
      res.status(200).json({
        ok: true,
        email: normalizedEmail,
        sent: true,
      });
    } catch (err) {
      const detail = err instanceof Error ? err.message : 'Unable to send email';
      console.error('[reserve-plot] Email delivery failed:', detail);
      res.status(502).json({
        ok: false,
        error: `Could not deliver email right now (${detail}). Please verify your mail provider settings and try again.`,
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: {
        middlewareMode: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Elixy Town server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
