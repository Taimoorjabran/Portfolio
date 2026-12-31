'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLock, faCircleCheck } from '@fortawesome/free-solid-svg-icons';

const PASSWORD_HINT = 'At least 8 characters with a letter and a number';

export default function ResetPasswordForm({ token }: { token: string }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (newPassword !== confirmPassword) {
      setError('The new passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword, confirmPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || 'Could not reset the password');
        return;
      }
      setDone(true);
    } catch {
      setError('Network error, please try again');
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="mt-6 space-y-5">
        <p role="status" className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800 flex gap-3">
          <FontAwesomeIcon icon={faCircleCheck} className="mt-0.5 h-4 w-4" />
          Your password has been reset. Sign in with your new password.
        </p>
        <Link
          href="/user/login"
          className="block text-center w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-2.5 rounded-lg shadow-md"
        >
          Go to sign in
        </Link>
      </div>
    );
  }

  const fields = [
    { id: 'newPassword', label: 'New password', value: newPassword, set: setNewPassword },
    { id: 'confirmPassword', label: 'Confirm new password', value: confirmPassword, set: setConfirmPassword },
  ];

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
      {fields.map((f) => (
        <div key={f.id}>
          <label htmlFor={f.id} className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
          <div className="relative">
            <FontAwesomeIcon icon={faLock} className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              id={f.id}
              type={show ? 'text' : 'password'}
              autoComplete="new-password"
              required
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      ))}
      <p className="text-xs text-gray-500 -mt-2">{PASSWORD_HINT}</p>
      <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
        Show passwords
      </label>
      {error && (
        <p role="alert" className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 rounded-lg shadow-md transition disabled:opacity-60"
      >
        {loading ? 'Saving…' : 'Set new password'}
      </button>
    </form>
  );
}
