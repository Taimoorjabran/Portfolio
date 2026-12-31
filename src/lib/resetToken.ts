import crypto from 'crypto';
import User from '@/models/User';

export const RESET_TOKEN_TTL_MINUTES = 30;
export const RESET_REQUEST_COOLDOWN_SECONDS = 60;

export function createResetToken() {
  const token = crypto.randomBytes(32).toString('hex');
  return { token, hash: hashResetToken(token) };
}

export function hashResetToken(token: string) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export function isWellFormedToken(token: unknown): token is string {
  return typeof token === 'string' && /^[a-f0-9]{64}$/.test(token);
}

/** Finds the user whose reset link this is, if it exists and has not expired. */
export async function findUserByResetToken(token: string) {
  if (!isWellFormedToken(token)) return null;
  return User.findOne({
    resetPasswordTokenHash: hashResetToken(token),
    resetPasswordExpires: { $gt: new Date() },
  });
}
