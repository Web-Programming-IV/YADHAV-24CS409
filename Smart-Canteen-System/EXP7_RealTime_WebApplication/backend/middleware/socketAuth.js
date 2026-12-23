/**
 * Socket.IO Authentication Middleware
 * Verifies JWT from HTTP-only cookie (`freshbite_token`) or handshake auth token
 * before allowing any WebSocket connection.
 */
const jwt = require('jsonwebtoken');
const User = require('../models/User');

function parseCookies(cookieHeader = '') {
  const cookies = {};
  cookieHeader.split(';').forEach((part) => {
    const index = part.indexOf('=');
    if (index > -1) {
      const key = part.slice(0, index).trim();
      const val = decodeURIComponent(part.slice(index + 1).trim());
      cookies[key] = val;
    }
  });
  return cookies;
}

const socketAuth = async (socket, next) => {
  try {
    const cookies = parseCookies(socket.handshake.headers?.cookie || '');
    const authToken =
      cookies.freshbite_token ||
      socket.handshake.auth?.token ||
      (socket.handshake.headers?.authorization?.startsWith('Bearer ')
        ? socket.handshake.headers.authorization.split(' ')[1]
        : null);

    if (!authToken) {
      return next(new Error('Unauthorized: Authentication token required.'));
    }

    const decoded = jwt.verify(authToken, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return next(new Error('Unauthorized: User account no longer exists.'));
    }

    socket.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new Error('Unauthorized: Session token expired.'));
    }
    return next(new Error('Unauthorized: Invalid authentication token.'));
  }
};

module.exports = { socketAuth, parseCookies };
