const mongoose = require('mongoose');

/**
 * Connect to MongoDB database instance
 * Uses MONGODB_URI from environment variables with local fallback
 * @returns {Promise<typeof mongoose>} Mongoose connection promise
 */
const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/marketmind';

  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error(`[MongoDB] Connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
