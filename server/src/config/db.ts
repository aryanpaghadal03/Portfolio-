import path from 'node:path';
import mongoose from 'mongoose';
import { env } from './env.js';

let isConnected = false;
let usingEmbedded = false;
let embeddedServer: { stop: () => Promise<void> } | null = null;

export const getDbMode = (): 'mongodb' | 'embedded' => {
  return usingEmbedded ? 'embedded' : 'mongodb';
};

export const connectDB = async (): Promise<void> => {
  if (isConnected || mongoose.connection.readyState === 1) {
    isConnected = true;
    return;
  }

  try {
    const conn = await mongoose.connect(env.mongodbUri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 2500,
      socketTimeoutMS: 45000,
    });

    isConnected = true;
    usingEmbedded = false;
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    if (env.nodeEnv === 'production') {
      console.error('MongoDB connection failed:', error);
      process.exit(1);
    }

    console.warn(
      `External MongoDB unavailable at ${env.mongodbUri}. Starting embedded MongoDB wire server for local development...`
    );

    try {
      const { EmbeddedMongoServer } = await import('../utils/embeddedMongo.js');
      const server = new EmbeddedMongoServer({
        dbName: 'portfolio',
        persistPath: path.resolve(process.cwd(), '.data', 'portfolio-db.json'),
      });
      const uri = await server.start();
      embeddedServer = server;
      const conn = await mongoose.connect(uri, { maxPoolSize: 10 });
      isConnected = true;
      usingEmbedded = true;
      console.log(`MongoDB (embedded wire server) connected: ${conn.connection.host}`);
    } catch (fallbackError) {
      console.error('Failed to connect to both MongoDB and embedded fallback:', fallbackError);
      process.exit(1);
    }
  }

  mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err);
    isConnected = false;
  });

  mongoose.connection.on('disconnected', () => {
    isConnected = false;
  });
};

export const disconnectDB = async (): Promise<void> => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
  if (embeddedServer) {
    await embeddedServer.stop();
    embeddedServer = null;
  }
  isConnected = false;
  usingEmbedded = false;
};
