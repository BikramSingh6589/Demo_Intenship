import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import testRoutes from './routes/testRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import { isConfigured } from './config/smtp.js';

dotenv.config();

const app = express();

// Enable CORS for any frontend to make requests
app.use(
  cors({
    origin: '*', // Allow all origins for this demo backend
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Standard body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to the Demo Internship API!',
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend is running',
    environment: process.env.NODE_ENV || 'development',
    emailService: isConfigured ? 'configured' : 'not_configured',
  });
});

// Register demo API routes
app.use('/api/test', testRoutes);
// Authentication routes
app.use('/api/auth', authRoutes);

// Handle 404 routes
app.use(notFound);

// Custom error handling middleware
app.use(errorHandler);

export default app;
