const express = require('express');
const { getOrders, getOrderById, createOrder, updateOrderStatus, deleteOrder } = require('../controllers/orderController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();
router.use(protect); // All order endpoints require authentication

router.route('/').get(getOrders).post(createOrder);
router
  .route('/:id')
  .get(getOrderById)
  .put(authorizeRoles('Admin'), updateOrderStatus)
  .delete(authorizeRoles('Admin'), deleteOrder);

module.exports = router;
