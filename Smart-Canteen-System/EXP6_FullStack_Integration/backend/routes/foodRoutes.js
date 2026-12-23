const express = require('express');
const { getAllFoods, getFoodById, createFood, updateFood, deleteFood } = require('../controllers/foodController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();
router
  .route('/')
  .get(getAllFoods)
  .post(protect, authorizeRoles('Admin'), createFood);
router
  .route('/:id')
  .get(getFoodById)
  .put(protect, authorizeRoles('Admin'), updateFood)
  .delete(protect, authorizeRoles('Admin'), deleteFood);

module.exports = router;
