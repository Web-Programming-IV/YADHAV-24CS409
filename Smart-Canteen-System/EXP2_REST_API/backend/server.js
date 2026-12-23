/**
 * Express Server Entry Point
 * Experiment 2 - Building REST APIs with Express.js & MongoDB
 * Brand: FreshBite - Smart Canteen
 */
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const foodRoutes = require('./routes/foodRoutes');
const orderRoutes = require('./routes/orderRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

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

// Root & Health Routes
app.get('/', (req, res) => {
  res.json({
    project: 'FreshBite - Smart Canteen',
    experiment: 'EXP2 - Building REST APIs with Express.js & MongoDB',
    endpoints: {
      foods: '/api/foods',
      orders: '/api/orders',
      health: '/api/health',
    },
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// REST API Routes
app.use('/api/foods', foodRoutes);
app.use('/api/orders', orderRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`FreshBite EXP2 REST API running on http://localhost:${PORT}`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = app;
