// config/db.js
import mongoose from 'mongoose';

// cache connection status for serverless scope
let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    // use existing database connection state if active
    return;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    isConnected = conn.connections[0].readyState;
    console.log(`mongodb connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`database connection error: ${error.message}`);
    console.log(error);
    // do not use process.exit(1) here on serverless targets
  }
};

export default connectDB;