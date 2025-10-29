import 'reflect-metadata';
// Load environment variables FIRST before any other imports
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import { config } from './config';
import { apiRouter } from './routes';
import { initializeDatabase } from './database/dataSource';
import { RedisClient } from './database/redisClient';

// Extend session type
declare module 'express-session' {
  interface SessionData {
    userId?: number;
    userEmail?: string;
  }
}

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Session middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: config.env === 'production',
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    }
  })
);

// Serve static files
app.use(express.static('public'));

// API routes
app.use('/api', apiRouter);

// Root route - serve login page
app.get('/', (req, res) => {
  res.sendFile('login.html', { root: './public' });
});

// Auth routes - serve login/register pages
app.get('/login', (req, res) => {
  res.sendFile('login.html', { root: './public' });
});

app.get('/register', (req, res) => {
  res.sendFile('register.html', { root: './public' });
});

app.get('/dashboard', (req, res) => {
  res.sendFile('dashboard.html', { root: './public' });
});

// Initialize database and start server
const PORT = config.port;

const startServer = async () => {
  try {
    // Initialize MySQL
    await initializeDatabase();
    
    // Initialize Redis
    const redisClient = RedisClient.getInstance();
    await redisClient.connect();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`📖 API Documentation: http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();


