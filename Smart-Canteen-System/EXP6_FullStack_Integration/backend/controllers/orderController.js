const mongoose = require('mongoose');
const Order = require('../models/Order');
const { ORDER_STATUSES } = require('../models/Order');
const Food = require('../models/Food');

// GET /api/orders - Admin gets all orders; Customer gets ONLY their own orders
const getOrders = async (req, res, next) => {
  try {
    const filter = req.user.role === 'Admin' ? {} : { user: req.user._id };
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/:id - Owner or Admin only
const getOrderById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid order ID.' });
    }
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
    if (req.user.role !== 'Admin' && String(order.user) !== String(req.user._id)) {
      return res.status(403).json({ success: false, message: 'Access denied to this order.' });
    }
    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// POST /api/orders - Calculates total amount on the server from trusted DB prices
const createOrder = async (req, res, next) => {
  try {
    const { customerName, customerEmail, phoneNumber, items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must include at least one food item.',
      });
    }

    const verifiedItems = [];
    let totalAmount = 0;

    for (const entry of items) {
      const foodId = entry.foodId || entry._id;
      const quantity = Number(entry.quantity);

      if (!foodId || !mongoose.Types.ObjectId.isValid(foodId)) {
        return res.status(400).json({ success: false, message: 'Invalid food ID.' });
      }
      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ success: false, message: 'Quantity must be at least 1.' });
      }

      const foodDoc = await Food.findById(foodId);
      if (!foodDoc) {
        return res.status(404).json({ success: false, message: 'Food item not found.' });
      }
      if (!foodDoc.availability) {
        return res.status(400).json({
          success: false,
          message: `${foodDoc.foodName} is currently unavailable.`,
        });
      }

      const subtotal = foodDoc.price * quantity;
      totalAmount += subtotal;
      verifiedItems.push({
        foodId: foodDoc._id,
        foodName: foodDoc.foodName,
        price: foodDoc.price,
        quantity,
        subtotal,
      });
    }

    const order = await Order.create({
      user: req.user._id,
      customerName: (customerName || req.user.fullName).trim(),
      customerEmail: (customerEmail || req.user.email).trim().toLowerCase(),
      phoneNumber: String(phoneNumber || '').trim(),
      items: verifiedItems,
      totalAmount,
      orderStatus: 'Pending',
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully.',
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/orders/:id - Admin only status update
const updateOrderStatus = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid order ID.' });
    }
    const { orderStatus } = req.body;
    if (!ORDER_STATUSES.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${ORDER_STATUSES.join(', ')}`,
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true, runValidators: true }
    );
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
    res.status(200).json({
      success: true,
      message: `Order status updated to ${orderStatus}.`,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/orders/:id - Admin only
const deleteOrder = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid order ID.' });
    }
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }
    res.status(200).json({ success: true, message: 'Order deleted.', data: { id: order._id } });
  } catch (error) {
    next(error);
  }
};

module.exports = { getOrders, getOrderById, createOrder, updateOrderStatus, deleteOrder };
