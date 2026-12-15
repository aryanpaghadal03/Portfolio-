import { env } from './config/env.js';
import { connectDB, disconnectDB, getDbMode } from './config/db.js';
import { seedDatabase } from './utils/seed.js';
import app from './app.js';

const startServer = async (): Promise<void> => {
  try {
    // Connect to database
    await connectDB();

    // Seed initial portfolio data if database is empty
    await seedDatabase();

    const dbStatus = getDbMode() === 'embedded' ? 'Connected (embedded)' : 'Connected';

    // Start HTTP server
    const server = app.listen(env.port, () => {
      console.log(`
╔══════════════════════════════════════════════════════════════╗
║  Portfolio API Server                                        ║
║  Environment: ${env.nodeEnv.padEnd(47)}║
║  Port: ${String(env.port).padEnd(54)}║
║  MongoDB: ${dbStatus.padEnd(51)}║
╚══════════════════════════════════════════════════════════════╝
      `);
    });

    // Graceful shutdown
    const shutdown = async (signal: string): Promise<void> => {
      console.log(`\nReceived ${signal}. Shutting down gracefully...`);
      server.close(async () => {
        console.log('HTTP server closed');
        await disconnectDB();
        process.exit(0);
      });

      setTimeout(() => {
        console.error('Forced shutdown after 10 seconds');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
