const express = require('express');
const { getAllFoods, createFood } = require('../controllers/foodController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();
router.route('/').get(getAllFoods).post(protect, authorizeRoles('Admin'), createFood);

module.exports = router;
