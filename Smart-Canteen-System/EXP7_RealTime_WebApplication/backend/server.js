/**
 * Express + Socket.IO Server Entry Point
 * Experiment 7 - Real-Time Web Application using WebSockets
 * Brand: FreshBite - Smart Canteen
 */
const http = require('http');
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const { Server } = require('socket.io');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const foodRoutes = require('./routes/foodRoutes');
const orderRoutes = require('./routes/orderRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const { socketAuth } = require('./middleware/socketAuth');
const { setupSocketHandler } = require('./sockets/socketHandler');

dotenv.config();

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

const io = new Server(server, {
  cors: {
    origin: CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT'],
  },
});

// Require authenticated JWT for every WebSocket connection
io.use(socketAuth);
setupSocketHandler(io);

// Make io accessible in controllers via req.app.get('io')
app.set('io', io);

app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/', (_req, res) => {
  res.json({
    project: 'FreshBite - Smart Canteen',
    experiment: 'EXP7 - Real-Time Web Application (Socket.IO)',
    websocket: 'Socket.IO enabled (JWT authenticated)',
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', realtime: true, timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/orders', orderRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  if (!process.env.JWT_SECRET) {
    console.error('FATAL: JWT_SECRET must be set in .env.');
    process.exit(1);
  }
  await connectDB();
  server.listen(PORT, () => {
    console.log(`FreshBite EXP7 Real-Time Server running on http://localhost:${PORT}`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = { app, server, io };
