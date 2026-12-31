import Link from 'next/link';
import Backdrop from '@/components/ui/Backdrop';
import dbConnect from '@/lib/dbConnect';
import { findUserByResetToken } from '@/lib/resetToken';
import ResetPasswordForm from './ResetPasswordForm';

export const dynamic = 'force-dynamic';

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: { token?: string | string[] };
}) {
  const token = typeof searchParams.token === 'string' ? searchParams.token : '';
  await dbConnect();
  const valid = Boolean(await findUserByResetToken(token));

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16 relative isolate overflow-hidden">
      <Backdrop variant="mesh" />
      <div className="w-full max-w-md rounded-2xl border border-white/70 bg-white/85 backdrop-blur-xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-gray-900 text-center">Choose a new password</h1>
        {valid ? (
          <ResetPasswordForm token={token} />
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
