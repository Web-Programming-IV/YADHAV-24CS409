const express = require('express');
const { getOrders, getOrderById, createOrder, updateOrderStatus } = require('../controllers/orderController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();
router.use(protect);

router.route('/').get(getOrders).post(createOrder);
router.route('/:id').get(getOrderById).put(authorizeRoles('Admin'), updateOrderStatus);

module.exports = router;
