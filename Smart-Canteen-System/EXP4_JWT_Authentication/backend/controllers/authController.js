/**
 * Authentication Controller
 * Endpoints: register, login, logout, profile, admin
 */
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET environment variable is not set.');
  }
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
};

const getCookieOptions = (rememberMe = false) => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  maxAge: rememberMe ? 7 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000,
});

// POST /api/auth/register
const registerUser = async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Full name, email, and password are required.',
      });
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match.',
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters long.',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    // Public registration always creates a Customer account
    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      role: 'Customer',
    });

    const token = signToken(user);
    res.cookie('freshbite_token', token, getCookieOptions(false));

    res.status(201).json({
      success: true,
      message: 'Account registered successfully.',
      user: user.toJSON(),
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const msg = Object.values(error.errors)
        .map((e) => e.message)
        .join(', ');
      return res.status(400).json({ success: false, message: msg });
    }
    res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again later.',
    });
  }
};

// POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password, rememberMe } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = signToken(user);
    res.cookie('freshbite_token', token, getCookieOptions(Boolean(rememberMe)));

    res.status(200).json({
      success: true,
      message: 'Login successful.',
      user: user.toJSON(),
    });
  } catch {
    res.status(500).json({
      success: false,
      message: 'Login failed. Please try again later.',
    });
  }
};

// POST /api/auth/logout
const logoutUser = (req, res) => {
  res.clearCookie('freshbite_token', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
  res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
};

// GET /api/auth/profile (Protected)
const getProfile = (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user.toJSON(),
  });
};

// GET /api/auth/admin (Protected + Admin Only)
const getAdminOverview = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCustomers = await User.countDocuments({ role: 'Customer' });
    const totalAdmins = await User.countDocuments({ role: 'Admin' });
    const users = await User.find().sort({ createdAt: -1 }).limit(20);

    res.status(200).json({
      success: true,
      message: 'Admin authorization verified successfully.',
      stats: { totalUsers, totalCustomers, totalAdmins },
      users,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: 'Unable to load admin overview.',
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getProfile,
  getAdminOverview,
};
