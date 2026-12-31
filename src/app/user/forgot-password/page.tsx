'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faCircleCheck, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import Backdrop from '@/components/ui/Backdrop';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sentMessage, setSentMessage] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || 'Something went wrong, please try again');
        return;
      }
      setSentMessage(data.message);
    } catch {
      setError('Network error, please try again');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-16 relative isolate overflow-hidden">
      <Backdrop variant="mesh" />
      <div className="w-full max-w-md rounded-2xl border border-white/70 bg-white/85 backdrop-blur-xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-gray-900 text-center">Forgot your password?</h1>
        <p className="mt-2 text-sm text-gray-500 text-center">
          Enter the email you signed up with and we&apos;ll send you a link to choose a new one.
        </p>

        {sentMessage ? (
          <div role="status" className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800 flex gap-3">
            <FontAwesomeIcon icon={faCircleCheck} className="mt-0.5 h-4 w-4" />
            <span>{sentMessage} Check your spam folder if you don&apos;t see it.</span>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <FontAwesomeIcon icon={faEnvelope} className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            {error && (
              <p role="alert" className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 rounded-lg shadow-md transition disabled:opacity-60"
            >
              {loading ? 'Sending…' : 'Send reset link'}
            </button>
          </form>
        )}

        <Link href="/user/login" className="mt-6 flex items-center justify-center gap-2 text-sm text-blue-600 hover:underline">
          <FontAwesomeIcon icon={faArrowLeft} className="h-3 w-3" />
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
