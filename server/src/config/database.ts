/**
 * MongoDB Database Configuration
 * 
 * Connects to MongoDB Atlas using Mongoose ODM
 * Implements connection pooling and error handling
 */

import mongoose from 'mongoose';

/**
 * Database connection configuration
 */
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    '❌ MONGODB_URI is not defined in environment variables. ' +
    'Please check your .env file and ensure MONGODB_URI is set.'
  );
}

/**
 * Connect to MongoDB database
 * 
 * Features:
 * - Auto-reconnection on failure
 * - Connection pooling for performance
 * - Graceful shutdown handling
 */
export const connectDatabase = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      // Connection options for production readiness
      maxPoolSize: 10, // Maximum number of connections in the pool
      serverSelectionTimeoutMS: 5000, // Timeout for server selection
      socketTimeoutMS: 45000, // Timeout for socket operations
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    throw error;
  }
};

/**
 * Graceful shutdown handler
 * Closes database connection when server shuts down
 */
export const closeDatabase = async (): Promise<void> => {
  try {
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed');
  } catch (error) {
    console.error('❌ Error closing MongoDB connection:', error);
    throw error;
  }
};

/**
 * Handle process termination signals
 */
process.on('SIGINT', async () => {
  console.log('\n⚠️  SIGINT received. Closing database connection...');
  await closeDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n⚠️  SIGTERM received. Closing database connection...');
  await closeDatabase();
  process.exit(0);
});

/**
 * Monitor database connection events
 */
mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  MongoDB disconnected. Attempting to reconnect...');
});

mongoose.connection.on('reconnected', () => {
  console.log('✅ MongoDB reconnected');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err);
});
