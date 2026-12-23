const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  maxAge: 24 * 60 * 60 * 1000,
});

const registerUser = async (req, res, next) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }
    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: 'Password must be at least 8 characters.' });
    }
    const normalized = email.trim().toLowerCase();
    if (await User.findOne({ email: normalized })) {
      return res.status(409).json({ success: false, message: 'Email already registered.' });
    }
    const user = await User.create({
      fullName: fullName.trim(),
      email: normalized,
      password,
      role: 'Customer',
    });
    res.cookie('freshbite_token', signToken(user), cookieOptions());
    res.status(201).json({ success: true, message: 'Account created.', user: user.toJSON() });
  } catch (err) {
    next(err);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || '').trim().toLowerCase() }).select('+password');
    if (!user || !(await user.comparePassword(password || ''))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }
    res.cookie('freshbite_token', signToken(user), cookieOptions());
    res.status(200).json({ success: true, message: 'Login successful.', user: user.toJSON() });
  } catch (err) {
    next(err);
  }
};

const logoutUser = (_req, res) => {
  res.clearCookie('freshbite_token', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
  res.status(200).json({ success: true, message: 'Logged out.' });
};

const getProfile = (req, res) => {
  res.status(200).json({ success: true, user: req.user.toJSON() });
};

module.exports = { registerUser, loginUser, logoutUser, getProfile };
