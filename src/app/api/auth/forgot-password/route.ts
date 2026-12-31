import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import { sendEmail } from '@/lib/mailer';
import {
  createResetToken,
  RESET_REQUEST_COOLDOWN_SECONDS,
  RESET_TOKEN_TTL_MINUTES,
} from '@/lib/resetToken';

const schema = z.object({ email: z.string().trim().email('Enter a valid email address').max(254) });

// The same reply whether or not the account exists, so the form can't be used to find accounts.
const GENERIC_REPLY = {
  message: 'If an account exists for that email, a reset link is on its way. It expires in 30 minutes.',
};

function baseUrl(req: NextRequest) {
  const configured = process.env.APP_URL || process.env.NEXTAUTH_URL;
  if (configured) return configured.replace(/\/+$/, '');
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  const proto = req.headers.get('x-forwarded-proto') || 'https';
  return host ? `${proto}://${host}` : new URL(req.url).origin;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0].message }, { status: 400 });
  }

  let user;
  try {
    await dbConnect();
    user = await User.findOne({ email: parsed.data.email });
  } catch (err) {
    console.error('Forgot-password database error:', err);
    return NextResponse.json(
      { message: 'Password reset is temporarily unavailable. Please try again in a few minutes.' },
      { status: 503 },
    );
  }
  if (!user) return NextResponse.json(GENERIC_REPLY);

  const now = Date.now();
  const last = user.resetPasswordRequestedAt?.getTime() ?? 0;
  if (now - last < RESET_REQUEST_COOLDOWN_SECONDS * 1000) {
    return NextResponse.json(GENERIC_REPLY);
  }

  const { token, hash } = createResetToken();
  // Update only these fields: a full save() would re-validate the whole document and fail
  // for older accounts that are missing fields added to the schema later (such as name).
  try {
    await User.updateOne(
      { _id: user._id },
      {
        $set: {
          resetPasswordTokenHash: hash,
          resetPasswordExpires: new Date(now + RESET_TOKEN_TTL_MINUTES * 60 * 1000),
          resetPasswordRequestedAt: new Date(now),
        },
      },
    );
  } catch (err) {
    console.error('Forgot-password update error:', err);
    return NextResponse.json(
      { message: 'Password reset is temporarily unavailable. Please try again in a few minutes.' },
      { status: 503 },
    );
  }

  const link = `${baseUrl(req)}/user/reset-password?token=${token}`;
  const firstName = user.name ? user.name.split(' ')[0] : 'there';

  const result = await sendEmail({
    to: user.email,
    subject: 'Reset your password',
    text: `Hi ${firstName},\n\nUse this link to choose a new password. It expires in ${RESET_TOKEN_TTL_MINUTES} minutes:\n${link}\n\nIf you didn't ask for this, you can ignore this email; your password won't change.\n\nTaimoor Jabran`,
    html: `<div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:auto;padding:24px;color:#1f2937">
  <h2 style="margin:0 0 16px;color:#1d4ed8">Reset your password</h2>
  <p>Hi ${escapeHtml(firstName)},</p>
  <p>Use the button below to choose a new password. The link expires in ${RESET_TOKEN_TTL_MINUTES} minutes.</p>
  <p style="margin:28px 0"><a href="${link}" style="background:#2563eb;color:#fff;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:bold">Choose a new password</a></p>
  <p style="font-size:13px;color:#6b7280">Or paste this link into your browser:<br><a href="${link}" style="color:#2563eb;word-break:break-all">${link}</a></p>
  <p style="font-size:13px;color:#6b7280">If you didn't ask for this, you can ignore this email; your password won't change.</p>
  <p style="margin-top:24px">Taimoor Jabran</p>
</div>`,
  });

  if (!result.sent) {
    if (result.reason === 'not-configured' && process.env.NODE_ENV !== 'production') {
      console.info(`[dev] No email provider configured. Password reset link: ${link}`);
    } else {
      console.error(`Password reset email was not sent (${result.reason}).`);
    }
  }

  return NextResponse.json(GENERIC_REPLY);
}
