import Link from 'next/link';
import Backdrop from '@/components/ui/Backdrop';
import dbConnect from '@/lib/dbConnect';
import { findUserByResetToken } from '@/lib/resetToken';
import ResetPasswordForm from './ResetPasswordForm';

export const dynamic = 'force-dynamic';

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token: rawToken } = await searchParams;
  const token = typeof rawToken === 'string' ? rawToken : '';
  let status: 'valid' | 'invalid' | 'unavailable';
  try {
    await dbConnect();
    status = (await findUserByResetToken(token)) ? 'valid' : 'invalid';
  } catch (err) {
    console.error('Reset-password page database error:', err);
    status = 'unavailable';
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16 relative isolate overflow-hidden">
      <Backdrop variant="mesh" />
      <div className="w-full max-w-md rounded-2xl border border-white/70 bg-white/85 backdrop-blur-xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-gray-900 text-center">Choose a new password</h1>
        {status === 'valid' ? (
          <ResetPasswordForm token={token} />
        ) : status === 'unavailable' ? (
          <p role="alert" className="mt-6 text-center text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-3">
            Password reset is temporarily unavailable. Please try this link again in a few minutes.
          </p>
        ) : (
          <div className="mt-6 space-y-5 text-center">
            <p role="alert" className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-3">
              This reset link is invalid or has expired. Links work once and last 30 minutes.
            </p>
            <Link href="/user/forgot-password" className="inline-block text-blue-600 font-medium hover:underline">
              Request a new link
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
