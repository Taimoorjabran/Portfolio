import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import LoginForm from '@/app/user/login/LoginForm';
import { authOptions } from '@/lib/auth';
import Backdrop from '@/components/ui/Backdrop';

export default async function Page() {
  const session = await getServerSession(authOptions);
  if (session) redirect('/dashboard');

  return (
    <div className="min-h-screen relative isolate overflow-hidden px-4 pt-24 pb-16">
      <Backdrop variant="mesh" />
      <LoginForm />
    </div>
  );
}
