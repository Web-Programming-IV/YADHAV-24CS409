const mongoose = require('mongoose');

const ORDER_STATUSES = [
  'Order Placed',
  'Pending',
  'Preparing',
  'Ready for Pickup',
  'Completed',
  'Cancelled',
];

const orderItemSchema = new mongoose.Schema(
  {
    foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
    foodName: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 1 },
    quantity: { type: Number, required: true, min: 1 },
    subtotal: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  customerName: { type: String, required: true, trim: true },
  customerEmail: { type: String, required: true, trim: true, lowercase: true },
  phoneNumber: { type: String, required: true, match: /^\d{10}$/ },
  items: {
    type: [orderItemSchema],
    validate: {
      validator: (arr) => Array.isArray(arr) && arr.length > 0,
      message: 'At least one food item is required.',
    },
  },
  totalAmount: { type: Number, required: true, min: 1 },
  orderStatus: {
    type: String,
    enum: ORDER_STATUSES,
    default: 'Order Placed',
  },
  statusHistory: [
    {
      status: { type: String, enum: ORDER_STATUSES },
      updatedAt: { type: Date, default: Date.now },
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Order', orderSchema);
module.exports.ORDER_STATUSES = ORDER_STATUSES;
