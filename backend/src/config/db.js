import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || process.env.MONGODB_URL;
    if (!mongoURI) {
      throw new Error('MONGO_URI environment variable is required');
    }
    const conn = await mongoose.connect(mongoURI);
    console.log(`\x1b[32m[MongoDB Connected]: Host: ${conn.connection.host}, DB: ${conn.connection.name}\x1b[0m`);
  } catch (error) {
    console.error(`\x1b[31m[MongoDB Connection Error]: ${error.message}\x1b[0m`);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
