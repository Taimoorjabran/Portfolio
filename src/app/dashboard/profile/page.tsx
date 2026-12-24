import { redirect } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faUserShield, faCalendar } from '@fortawesome/free-solid-svg-icons';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ChangePasswordForm from '@/components/dashboard/ChangePasswordForm';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';

interface ProfileUser {
  name?: string;
  email: string;
  role?: string;
  createdAt?: Date;
}

export default async function ProfilePage() {
  const session = await getSession();
  if (!session?.user?.email) redirect('/user/login');

  await dbConnect();
  const user = await User.findOne({ email: session.user.email })
    .select('name email role createdAt')
    .lean<ProfileUser>();
  if (!user) redirect('/user/login');

  const initials = (user.name || user.email)
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto grid gap-6 lg:grid-cols-5">
        <section className="lg:col-span-2 rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-xl p-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white grid place-items-center text-2xl font-bold shadow-lg">
              {initials}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{user.name || 'Your profile'}</h1>
              <p className="text-sm text-gray-500">Account details</p>
            </div>
          </div>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faEnvelope} className="h-4 w-4 text-blue-600" />
              <dt className="sr-only">Email</dt>
              <dd className="text-gray-700 break-all">{user.email}</dd>
            </div>
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faUserShield} className="h-4 w-4 text-blue-600" />
              <dt className="sr-only">Role</dt>
              <dd className="text-gray-700 capitalize">{user.role || 'user'}</dd>
            </div>
            {user.createdAt && (
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faCalendar} className="h-4 w-4 text-blue-600" />
                <dt className="sr-only">Member since</dt>
                <dd className="text-gray-700">
                  Member since{' '}
                  {new Date(user.createdAt).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
                </dd>
              </div>
            )}
          </dl>
        </section>

        <section className="lg:col-span-3 rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-xl p-6">
          <h2 className="text-xl font-bold text-gray-900">Reset password</h2>
          <p className="text-sm text-gray-500 mt-1 mb-6">
            Confirm your current password, then choose a new one.
          </p>
          <ChangePasswordForm />
        </section>
      </div>
    </DashboardLayout>
  );
}
