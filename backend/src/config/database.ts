import mongoose from 'mongoose';

export async function connectDatabase() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/aio-square';
    
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected successfully');
    
    return mongoose.connection;
  } catch (error) {
    console.warn('⚠️  MongoDB connection failed (development mode - continuing without database):', (error as any).message);
    // In development, allow server to run without MongoDB
    // In production, you should set MongoDB URI and handle this differently
  }
}

export function closeDatabase() {
  return mongoose.connection.close();
}
