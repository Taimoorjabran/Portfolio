import mongoose from 'mongoose';

// type for cached connection
interface CachedConnection {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Extend the globalThis interface
declare global {
  var mongoose: CachedConnection; 
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents creating multiple connections in development.
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    // Checked here, not at import time, so `next build` can load route modules without database settings.
    const MONGODB_URI = process.env.MONGODB_URI;
    if (!MONGODB_URI) {
      throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
    }
    const opts = {
      bufferCommands: false,
      // Fail fast instead of hanging the request when the database is unreachable.
      serverSelectionTimeoutMS: 8000,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }
  try {
    cached.conn = await cached.promise;
  } catch (err) {
    // Don't cache a failed connection: the next request should try again.
    cached.promise = null;
    throw err;
  }
  return cached.conn;
}

export default dbConnect;