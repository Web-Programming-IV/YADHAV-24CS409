const mongoose = require('mongoose');
const Order = require('../models/Order');
const { ORDER_STATUSES } = require('../models/Order');
const Food = require('../models/Food');
const { emitNewOrder, emitOrderStatusUpdated } = require('../sockets/socketHandler');

const getOrders = async (req, res, next) => {
  try {
    const filter = req.user.role === 'Admin' ? {} : { user: req.user._id };
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (err) {
    next(err);
  }
};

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
      return res.status(403).json({ success: false, message: 'Unauthorized access to order.' });
    }
    res.status(200).json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

const createOrder = async (req, res, next) => {
  try {
    const { customerName, customerEmail, phoneNumber, items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Order must include at least one item.' });
    }

    const verifiedItems = [];
    let totalAmount = 0;

    for (const entry of items) {
      const foodId = entry.foodId || entry._id;
      const quantity = Number(entry.quantity);
      if (!foodId || !mongoose.Types.ObjectId.isValid(foodId) || !Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ success: false, message: 'Invalid food item or quantity.' });
      }
      const foodDoc = await Food.findById(foodId);
      if (!foodDoc || !foodDoc.availability) {
        return res.status(400).json({ success: false, message: 'Requested food item is unavailable.' });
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
      orderStatus: 'Order Placed',
      statusHistory: [{ status: 'Order Placed', updatedAt: new Date() }],
    });

    // Real-time notification to Admin and Student
    const io = req.app.get('io');
    emitNewOrder(io, order);

    res.status(201).json({
      success: true,
      message: 'Order placed successfully.',
      data: order,
    });
  } catch (err) {
    next(err);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid order ID.' });
    }
    const { orderStatus } = req.body;
    if (!ORDER_STATUSES.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: `Allowed statuses: ${ORDER_STATUSES.join(', ')}`,
      });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    order.orderStatus = orderStatus;
    order.statusHistory.push({ status: orderStatus, updatedAt: new Date() });
    await order.save();

    // Real-time broadcast to Student & Admin
    const io = req.app.get('io');
    emitOrderStatusUpdated(io, order);

    res.status(200).json({
      success: true,
      message: `Order status updated to ${orderStatus}.`,
      data: order,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getOrders, getOrderById, createOrder, updateOrderStatus };
