const express = require('express');
const {
  registerUser,
  loginUser,
  logoutUser,
  getProfile,
  getAdminOverview,
} = require('../controllers/authController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.get('/profile', protect, getProfile);
router.get('/admin', protect, authorizeRoles('Admin'), getAdminOverview);

module.exports = router;
