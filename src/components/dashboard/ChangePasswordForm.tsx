'use client';

import { FormEvent, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash, faLock, faCircleCheck } from '@fortawesome/free-solid-svg-icons';

type Field = 'currentPassword' | 'newPassword' | 'confirmPassword';

const LABELS: Record<Field, string> = {
  currentPassword: 'Current password',
  newPassword: 'New password',
  confirmPassword: 'Confirm new password',
};

function strength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return Math.min(score, 4);
}

const STRENGTH = [
  { label: 'Too weak', color: 'bg-red-500' },
  { label: 'Weak', color: 'bg-orange-500' },
  { label: 'Fair', color: 'bg-yellow-500' },
  { label: 'Good', color: 'bg-blue-500' },
  { label: 'Strong', color: 'bg-green-500' },
];

export default function ChangePasswordForm() {
  const [values, setValues] = useState<Record<Field, string>>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ message: string; field?: Field } | null>(null);
  const [done, setDone] = useState(false);

  const score = strength(values.newPassword);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setDone(false);

    if (values.newPassword !== values.confirmPassword) {
      setError({ message: 'The new passwords do not match', field: 'confirmPassword' });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError({ message: data.message || 'Could not update the password', field: data.field });
        return;
      }
      setDone(true);
      setValues({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch {
      setError({ message: 'Network error, please try again' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {(Object.keys(LABELS) as Field[]).map((field) => (
        <div key={field}>
          <label htmlFor={field} className="block text-sm font-medium text-gray-700 mb-1">
            {LABELS[field]}
          </label>
          <div className="relative">
            <FontAwesomeIcon
              icon={faLock}
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
            />
            <input
              id={field}
              name={field}
              type={show ? 'text' : 'password'}
              autoComplete={field === 'currentPassword' ? 'current-password' : 'new-password'}
              required
              value={values[field]}
              onChange={(e) => setValues((v) => ({ ...v, [field]: e.target.value }))}
              aria-invalid={error?.field === field}
              className={`w-full pl-10 pr-3 py-2.5 rounded-lg border bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                error?.field === field ? 'border-red-400' : 'border-gray-300'
              }`}
            />
          </div>
          {field === 'newPassword' && values.newPassword && (
            <div className="mt-2">
              <div className="flex gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${i < score ? STRENGTH[score].color : 'bg-gray-200'}`}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {STRENGTH[score].label} · at least 8 characters with a letter and a number
              </p>
            </div>
          )}
        </div>
      ))}

      <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
        <FontAwesomeIcon icon={show ? faEyeSlash : faEye} className="h-4 w-4" />
        Show passwords
      </label>

      {error && (
        <p role="alert" className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error.message}
        </p>
      )}
      {done && (
        <p role="status" className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2 flex items-center gap-2">
          <FontAwesomeIcon icon={faCircleCheck} className="h-4 w-4" />
          Password updated. Use your new password next time you sign in.
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 rounded-lg shadow-md transition disabled:opacity-60"
      >
        {loading ? 'Updating…' : 'Reset password'}
      </button>
    </form>
  );
}
