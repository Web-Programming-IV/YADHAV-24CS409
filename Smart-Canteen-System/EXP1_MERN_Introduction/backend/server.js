/**
 * Express.js Server Entry Point
 * Experiment 1 - Introduction to MERN Stack
 * Brand: FreshBite - Smart Canteen
 *
 * NOTE: Experiment 1 intentionally does NOT implement real JWT authentication.
 *       JWT authentication is introduced in Experiment 4.
 */
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
);
app.use(express.json());

// Basic sample food list for Experiment 1 homepage demonstration
const demoFoods = [
  {
    id: 1,
    foodName: 'Idli',
    category: 'Breakfast',
    description: 'Soft steamed rice cakes served with hot sambar and fresh coconut chutney.',
    price: 30,
    image: '/images/idli.png',
    availability: true,
  },
  {
    id: 2,
    foodName: 'Dosa',
    category: 'Breakfast',
    description: 'Golden crispy South Indian crepe served with spiced potato filling and chutneys.',
    price: 50,
    image: '/images/dosa.png',
    availability: true,
  },
  {
    id: 3,
    foodName: 'Poori',
    category: 'Breakfast',
    description: 'Fluffy deep-fried whole wheat bread served with flavorful potato masala.',
    price: 45,
    image: '/images/poori.png',
    availability: true,
  },
  {
    id: 4,
    foodName: 'Meals',
    category: 'Lunch',
    description: 'Traditional South Indian thali with rice, sambar, rasam, poriyal, curd, and papad.',
    price: 80,
    image: '/images/meals.png',
    availability: true,
  },
  {
    id: 5,
    foodName: 'Fried Rice',
    category: 'Dinner',
    description: 'Aromatic stir-fried rice tossed with crisp vegetables and gentle spices.',
    price: 90,
    image: '/images/fried-rice.png',
    availability: true,
  },
];

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    project: 'FreshBite - Smart Canteen',
    experiment: 'EXP1 - Introduction to MERN Stack',
    message: 'Express backend server is running successfully.',
  });
});

// Health & database status endpoint
app.get('/api/health', (req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  const dbStatus = states[mongoose.connection.readyState] || 'unknown';

  res.json({
    status: 'OK',
    server: 'Express.js',
    port: PORT,
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
});

// Demonstration foods endpoint
app.get('/api/foods', (req, res) => {
  res.json({
    success: true,
    count: demoFoods.length,
    data: demoFoods,
  });
});

// Demonstration login endpoint (NO real JWT or password hashing in EXP1)
app.post('/api/demo-login', (req, res) => {
  const { email, password, rememberMe } = req.body || {};

  if (!email || !email.trim() || !password || !password.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Please enter both email address and password.',
    });
  }

  if (!email.includes('@')) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address.',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Demonstration login successful (no JWT issued in EXP1).',
    user: {
      name: email.split('@')[0],
      email: email.trim(),
      role: 'Student (Demo)',
      rememberMe: Boolean(rememberMe),
    },
  });
});

// Start server after attempting MongoDB connection
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`FreshBite EXP1 Server running on http://localhost:${PORT}`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = app;
