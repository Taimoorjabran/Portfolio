import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import { newPasswordSchema } from '@/lib/passwordRules';
import { findUserByResetToken } from '@/lib/resetToken';

const schema = z
  .object({
    token: z.string().regex(/^[a-f0-9]{64}$/, 'This reset link is invalid or has expired'),
    newPassword: newPasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'The new passwords do not match',
    path: ['confirmPassword'],
  });

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json({ message: issue.message, field: issue.path[0] }, { status: 400 });
  }

  let user;
  try {
    await dbConnect();
    user = await findUserByResetToken(parsed.data.token);
  } catch (err) {
    console.error('Reset-password database error:', err);
    return NextResponse.json(
      { message: 'Password reset is temporarily unavailable. Please try again in a few minutes.' },
      { status: 503 },
    );
  }
  if (!user) {
    return NextResponse.json(
      { message: 'This reset link is invalid or has expired. Request a new one.', field: 'token' },
      { status: 400 },
    );
  }

  const password = await bcrypt.hash(parsed.data.newPassword, 10);
  // Match the token hash too, so the same link can't be used twice even by two requests at once.
  const result = await User.updateOne(
    { _id: user._id, resetPasswordTokenHash: user.resetPasswordTokenHash },
    { $set: { password }, $unset: { resetPasswordTokenHash: 1, resetPasswordExpires: 1 } },
  );
  if (result.modifiedCount !== 1) {
    return NextResponse.json(
      { message: 'This reset link is invalid or has expired. Request a new one.', field: 'token' },
      { status: 400 },
    );
  }

  return NextResponse.json({ message: 'Password updated. You can now sign in.' });
}
