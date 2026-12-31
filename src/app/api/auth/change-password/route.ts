import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import { newPasswordSchema } from '@/lib/passwordRules';

const schema = z
  .object({
    currentPassword: z.string().min(1, 'Enter your current password'),
    newPassword: newPasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'The new passwords do not match',
    path: ['confirmPassword'],
  })
  .refine((d) => d.newPassword !== d.currentPassword, {
    message: 'Choose a password different from your current one',
    path: ['newPassword'],
  });

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.user?.email) {
    return NextResponse.json({ message: 'Please sign in again' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json(
      { message: issue.message, field: issue.path[0] },
      { status: 400 },
    );
  }

  await dbConnect();
  const user = await User.findOne({ email: session.user.email });
  if (!user) {
    return NextResponse.json({ message: 'Account not found' }, { status: 404 });
  }

  const matches = await bcrypt.compare(parsed.data.currentPassword, user.password);
  if (!matches) {
    return NextResponse.json(
      { message: 'Your current password is incorrect', field: 'currentPassword' },
      { status: 400 },
    );
  }

  // Update only the password: a full save() fails for older accounts missing newer required fields.
  await User.updateOne({ _id: user._id }, { $set: { password: await bcrypt.hash(parsed.data.newPassword, 10) } });

  return NextResponse.json({ message: 'Password updated' });
}
