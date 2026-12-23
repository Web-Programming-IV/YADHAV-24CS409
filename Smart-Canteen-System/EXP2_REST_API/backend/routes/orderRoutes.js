/**
 * Order REST API Routes
 * Base URL: /api/orders
 */
const express = require('express');
const {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} = require('../controllers/orderController');

const router = express.Router();

router.route('/').get(getAllOrders).post(createOrder);
router.route('/:id').get(getOrderById).put(updateOrderStatus).delete(deleteOrder);

module.exports = router;
