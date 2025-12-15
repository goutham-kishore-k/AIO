import mongoose from 'mongoose';
import { env } from './env';

export async function connectDatabase() {
  try {
    const mongoUri = env.mongoUri;

    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected successfully');
    
    return mongoose.connection;
  } catch (error) {
    if (env.nodeEnv === 'production') {
      console.error('❌ MongoDB connection failed. Shutting down in production.');
      throw error;
    }

    console.warn('⚠️  MongoDB connection failed (non-production) - server will continue:', (error as any).message);
  }
}

export function closeDatabase() {
  return mongoose.connection.close();
}
