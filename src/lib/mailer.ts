/**
 * Sends transactional email through an HTTP API, with no extra dependency.
 *
 * Configure one provider with environment variables:
 *   BREVO_API_KEY   Brevo (free plan; the sender can be a single verified address such as Gmail)
 *   RESEND_API_KEY  Resend (needs a verified domain to email other people)
 * and the sender:
 *   EMAIL_FROM      e.g. "Taimoor Jabran <you@example.com>"
 */

interface Email {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export type SendResult = { sent: true } | { sent: false; reason: 'not-configured' | 'provider-error' };

function parseFrom(from: string) {
  const match = from.match(/^\s*(.*?)\s*<\s*([^>]+)\s*>\s*$/);
  return match ? { name: match[1] || undefined, email: match[2] } : { name: undefined, email: from.trim() };
}

export async function sendEmail(email: Email): Promise<SendResult> {
  const from = process.env.EMAIL_FROM;
  if (!from || !(process.env.BREVO_API_KEY || process.env.RESEND_API_KEY)) {
    return { sent: false, reason: 'not-configured' };
  }

  try {
    let res: Response;
    if (process.env.BREVO_API_KEY) {
      res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': process.env.BREVO_API_KEY,
          'content-type': 'application/json',
          accept: 'application/json',
        },
        body: JSON.stringify({
          sender: parseFrom(from),
          to: [{ email: email.to }],
          subject: email.subject,
          htmlContent: email.html,
          textContent: email.text,
        }),
      });
    } else {
      res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({ from, to: [email.to], subject: email.subject, html: email.html, text: email.text }),
      });
    }

    if (!res.ok) {
      console.error('Email provider rejected the message:', res.status, (await res.text()).slice(0, 300));
      return { sent: false, reason: 'provider-error' };
    }
    return { sent: true };
  } catch (err) {
    console.error('Email provider request failed:', err);
    return { sent: false, reason: 'provider-error' };
  }
}
