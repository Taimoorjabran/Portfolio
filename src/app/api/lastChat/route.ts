import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';

// Remembers who the signed-in user last chatted with.
export async function POST(req: Request) {
  const session = await getSession();
  const me = session?.user?.email;
  if (!me) return NextResponse.json({ success: false, error: 'Please sign in' }, { status: 401 });

  let lastChattedWith: unknown;
  try {
    ({ lastChattedWith } = await req.json());
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }
  if (typeof lastChattedWith !== 'string' || lastChattedWith.length > 254) {
    return NextResponse.json({ success: false, error: 'Invalid lastChattedWith' }, { status: 400 });
  }

  try {
    await dbConnect();
    await User.updateOne({ email: me }, { lastChattedWith });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to update lastChattedWith:', error);
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}
