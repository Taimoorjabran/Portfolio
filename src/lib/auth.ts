import { getServerSession } from 'next-auth';
import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { MongoDBAdapter } from '@next-auth/mongodb-adapter';
import { compare } from 'bcryptjs';
import clientPromise from '@/lib/mongodb';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';

export const authOptions: NextAuthOptions = {
  adapter: MongoDBAdapter(clientPromise),
  session: {
    strategy: 'jwt',
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Missing email or password');
        }

        let user;
        try {
          await dbConnect();
          user = await User.findOne({ email: credentials.email });
        } catch (err) {
          // Never show database details (hostnames, driver errors) on the sign-in form.
          console.error('Sign-in database error:', err);
          throw new Error('Sign-in is temporarily unavailable. Please try again in a few minutes.');
        }

        if (!user) {
          throw new Error('Invalid email or password');
        }

        const isValid = await compare(credentials.password, user.password);
        if (!isValid) {
          throw new Error('Invalid email or password');
        }

        return {
          id: user._id.toString(),
          email: user.email,
          role: user.role || 'user',
        };
      },
    }),
  ],
  pages: {
    signIn: '/user/login',
    error: '/user/login',
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role || 'user';
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token) {
        session.user.role = (token as { role?: string }).role;
      }
      return session;
    },
  },
};


export const getSession = async () => {
  return await getServerSession(authOptions);
};
