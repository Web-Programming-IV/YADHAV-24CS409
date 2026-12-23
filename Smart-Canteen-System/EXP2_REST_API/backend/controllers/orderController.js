/**
 * Order Controller - CRUD Operations
 * Routes: /api/orders
 */
const mongoose = require('mongoose');
const Order = require('../models/Order');
const { ORDER_STATUSES } = require('../models/Order');
const Food = require('../models/Food');

// GET /api/orders - Retrieve all orders
const getAllOrders = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.email) {
      filter.customerEmail = req.query.email.trim().toLowerCase();
    }
    if (req.query.status && ORDER_STATUSES.includes(req.query.status)) {
      filter.orderStatus = req.query.status;
    }

    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/:id - Retrieve a single order by ID
const getOrderById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid order ID: ${req.params.id}`,
      });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/orders - Create a new food order (prices verified from MongoDB)
const createOrder = async (req, res, next) => {
  try {
    const { customerName, customerEmail, phoneNumber, items } = req.body;

    if (!customerName || !customerEmail || !phoneNumber) {
      return res.status(400).json({
        success: false,
        message: 'customerName, customerEmail, and phoneNumber are required.',
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please include at least one food item in the order.',
      });
    }

    // Look up trusted food prices from MongoDB and compute total on server
    const verifiedItems = [];
    let totalAmount = 0;

    for (const entry of items) {
      const foodId = entry.foodId || entry._id;
      const quantity = Number(entry.quantity);

      if (!foodId || !mongoose.Types.ObjectId.isValid(foodId)) {
        return res.status(400).json({
          success: false,
          message: `Invalid or missing foodId: ${foodId}`,
        });
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: 'Item quantity must be a positive integer.',
        });
      }

      const foodDoc = await Food.findById(foodId);
      if (!foodDoc) {
        return res.status(404).json({
          success: false,
          message: `Food item not found for ID: ${foodId}`,
        });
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
      customerName,
      customerEmail,
      phoneNumber,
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

// PUT /api/orders/:id - Update order status
const updateOrderStatus = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid order ID: ${req.params.id}`,
      });
    }

    const { orderStatus } = req.body;
    if (!orderStatus || !ORDER_STATUSES.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: `Invalid orderStatus. Allowed values: ${ORDER_STATUSES.join(', ')}`,
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      });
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

// DELETE /api/orders/:id - Delete an order
const deleteOrder = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid order ID: ${req.params.id}`,
      });
    }

    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Order deleted successfully.',
      data: { id: order._id },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  deleteOrder,
};
