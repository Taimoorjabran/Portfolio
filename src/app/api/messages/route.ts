import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/dbConnect';
import Chat from '@/models/Chat';
import User from '@/models/User';

const PAGE_SIZE = 100;

// Returns the latest messages between the signed-in user and `otherEmail`.
export async function GET(req: NextRequest) {
  const session = await getSession();
  const me = session?.user?.email;
  if (!me) return NextResponse.json({ error: 'Please sign in' }, { status: 401 });

  const otherEmail = new URL(req.url).searchParams.get('otherEmail')?.trim();
  if (!otherEmail) return NextResponse.json({ error: 'Missing otherEmail' }, { status: 400 });

  try {
    await dbConnect();

    // Regular users may only talk to an admin (Taimoor); admins may open any conversation.
    if (session.user.role !== 'admin') {
      const other = await User.findOne({ email: otherEmail }).select('role').lean<{ role?: string }>();
      if (other?.role !== 'admin') return NextResponse.json({ error: 'Not allowed' }, { status: 403 });
    }

    const latest = await Chat.find({
      $or: [
        { sender: me, recipient: otherEmail },
        { sender: otherEmail, recipient: me },
      ],
    })
      .sort({ timestamp: -1 })
      .limit(PAGE_SIZE)
      .lean();

    return NextResponse.json(latest.reverse());
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
