/**
 * Food REST API Routes
 * Base URL: /api/foods
 */
const express = require('express');
const {
  getAllFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
} = require('../controllers/foodController');

const router = express.Router();

router.route('/').get(getAllFoods).post(createFood);
router.route('/:id').get(getFoodById).put(updateFood).delete(deleteFood);

module.exports = router;
