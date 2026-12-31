import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import express, { Request, Response } from 'express';
import { createServer } from 'http';
import { Server, Socket } from 'socket.io';
import next from 'next';
import { getToken } from 'next-auth/jwt';
import dbConnect from './src/lib/dbConnect';
import Chat from './src/models/Chat';
import User from './src/models/User';

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const port = parseInt(process.env.PORT || '3000', 10);

const MAX_MESSAGE_LENGTH = 2000;
const RATE_WINDOW_MS = 10_000;
const RATE_MAX_MESSAGES = 10;

interface Identity {
  email: string;
  role: 'admin' | 'user';
}

function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    const name = part.slice(0, i).trim();
    const value = part.slice(i + 1).trim();
    try {
      out[name] = decodeURIComponent(value);
    } catch {
      out[name] = value;
    }
  }
  return out;
}

const room = (email: string) => `user:${email}`;

app.prepare().then(() => {
  const server = express();
  const httpServer = createServer(server);

  const allowedOrigin = process.env.NEXTAUTH_URL?.replace(/\/+$/, '');
  const io = new Server(httpServer, {
    path: '/api/socket',
    // Same-origin by default; only the site's own URL may connect cross-origin.
    cors: allowedOrigin ? { origin: allowedOrigin, credentials: true } : undefined,
  });

  // Every socket must carry a valid NextAuth session; identity comes from it, never from the client.
  io.use(async (socket, nextFn) => {
    try {
      const req = socket.request;
      const cookies = parseCookies(req.headers.cookie);
      // NextAuth prefixes the cookie with __Secure- on https; accept whichever one the browser sent.
      const secureCookie = Object.keys(cookies).some((n) => n.startsWith('__Secure-next-auth.session-token'));
      const token = await getToken({
        req: { headers: req.headers, cookies } as never,
        secret: process.env.NEXTAUTH_SECRET,
        secureCookie,
      });
      if (!token?.email) return nextFn(new Error('unauthorized'));
      const identity: Identity = {
        email: token.email,
        role: (token as { role?: string }).role === 'admin' ? 'admin' : 'user',
      };
      socket.data.user = identity;
      nextFn();
    } catch {
      nextFn(new Error('unauthorized'));
    }
  });

  // email -> role and number of open sockets (one person can have several tabs open)
  const online = new Map<string, { role: Identity['role']; sockets: number }>();

  async function broadcastPresence() {
    const admins = [...online].filter(([, v]) => v.role === 'admin').map(([email]) => email);
    const everyone = [...online.keys()];
    for (const s of await io.fetchSockets()) {
      // Admins see who is online; regular users only see whether an admin is online.
      s.emit('online_users', (s.data.user as Identity).role === 'admin' ? everyone : admins);
    }
  }

  async function canMessage(from: Identity, recipient: string) {
    if (!recipient || recipient === from.email) return false;
    await dbConnect();
    const target = await User.findOne({ email: recipient }).select('role').lean<{ role?: string }>();
    if (!target) return false;
    return from.role === 'admin' || target.role === 'admin';
  }

  io.on('connection', (socket: Socket) => {
    const me = socket.data.user as Identity;
    socket.join(room(me.email));

    const entry = online.get(me.email);
    online.set(me.email, { role: me.role, sockets: (entry?.sockets ?? 0) + 1 });
    void broadcastPresence();

    const sentAt: number[] = [];

    socket.on('send_message', async (msg: unknown) => {
      try {
        const { recipient, message } = (msg ?? {}) as { recipient?: unknown; message?: unknown };
        const to = typeof recipient === 'string' ? recipient.trim() : '';
        const text = typeof message === 'string' ? message.trim() : '';
        if (!text || text.length > MAX_MESSAGE_LENGTH) return;

        const now = Date.now();
        while (sentAt.length && now - sentAt[0] > RATE_WINDOW_MS) sentAt.shift();
        if (sentAt.length >= RATE_MAX_MESSAGES) {
          socket.emit('chat_error', 'You are sending messages too quickly. Please wait a moment.');
          return;
        }
        // Count the attempt before any await, so a burst can't slip past the limit.
        sentAt.push(now);

        if (!(await canMessage(me, to))) {
          socket.emit('chat_error', 'You can’t message this person.');
          return;
        }

        const chat = await Chat.create({ sender: me.email, recipient: to, message: text, timestamp: new Date() });
        await User.updateOne({ email: me.email }, { lastChattedWith: to });

        io.to(room(to)).to(room(me.email)).emit('receive_message', chat);
      } catch (err) {
        console.error('Message save error:', err);
      }
    });

    socket.on('typing', (payload: unknown) => {
      const to = typeof (payload as { recipient?: unknown })?.recipient === 'string'
        ? ((payload as { recipient: string }).recipient)
        : '';
      const target = online.get(to);
      if (!target || to === me.email) return;
      if (me.role !== 'admin' && target.role !== 'admin') return;
      io.to(room(to)).emit('typing', me.email);
    });

    socket.on('disconnect', () => {
      const current = online.get(me.email);
      if (current && current.sockets > 1) online.set(me.email, { ...current, sockets: current.sockets - 1 });
      else online.delete(me.email);
      void broadcastPresence();
    });
  });

  server.use((req: Request, res: Response) => {
    return handle(req, res);
  });

  httpServer.listen(port, () => {
    console.log(`Server ready on http://localhost:${port}`);
  });
});
