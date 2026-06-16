import dotenv from 'dotenv';
import app from './src/app.js';
import connectDB from './src/config/db.js';

// Load environment variables from .env
dotenv.config();

const PORT = process.env.PORT || 5001;

// Connect to MongoDB and then start the server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`\n==================================================`);
      console.log(`\x1b[36m[Server Started]: Running in ${process.env.NODE_ENV || 'development'} mode\x1b[0m`);
      console.log(`\x1b[36m[Server URL]:     http://localhost:${PORT}\x1b[0m`);
      console.log(`==================================================\n`);
    });
  } catch (error) {
    console.error(`\x1b[31m[Server Error]: Failed to start the server: ${error.message}\x1b[0m`);
    process.exit(1);
  }
};

startServer();
