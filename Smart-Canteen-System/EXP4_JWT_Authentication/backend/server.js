/**
 * Express Server Entry Point
 * Experiment 4 - User Authentication with JWT
 * Brand: FreshBite - Smart Canteen
 */
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true, // Allow HTTP-only cookies from frontend
  })
);
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
  res.json({
    project: 'FreshBite - Smart Canteen',
    experiment: 'EXP4 - User Authentication with JWT',
    endpoints: [
      'POST /api/auth/register',
      'POST /api/auth/login',
      'POST /api/auth/logout',
      'GET /api/auth/profile',
      'GET /api/auth/admin',
    ],
  });
});

app.use('/api/auth', authRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

const startServer = async () => {
  if (!process.env.JWT_SECRET) {
    console.error('FATAL: JWT_SECRET is not set in .env. Copy .env.example to .env and configure it.');
    process.exit(1);
  }
  await connectDB();
  app.listen(PORT, () => {
    console.log(`FreshBite EXP4 Auth Server running on http://localhost:${PORT}`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = app;
