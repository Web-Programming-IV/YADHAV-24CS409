/**
 * Order Mongoose Model
 * Stores customer food orders for FreshBite Smart Canteen.
 */
const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    foodId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Food',
      required: [true, 'Food item reference (foodId) is required'],
    },
    foodName: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: [1, 'Item price must be greater than zero'],
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Quantity must be at least 1'],
    },
    subtotal: {
      type: Number,
      required: true,
      min: [1, 'Subtotal must be greater than zero'],
    },
  },
  { _id: false }
);

const ORDER_STATUSES = ['Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'];

const orderSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true,
    minlength: [3, 'Customer name must be at least 3 characters'],
  },
  customerEmail: {
    type: String,
    required: [true, 'Customer email is required'],
    trim: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^\d{10}$/, 'Phone number must contain exactly 10 digits'],
  },
  items: {
    type: [orderItemSchema],
    validate: {
      validator: (arr) => Array.isArray(arr) && arr.length > 0,
      message: 'An order must contain at least one food item',
    },
  },
  totalAmount: {
    type: Number,
    required: true,
    min: [1, 'Total amount must be greater than zero'],
  },
  orderStatus: {
    type: String,
    enum: {
      values: ORDER_STATUSES,
      message: `Order status must be one of: ${ORDER_STATUSES.join(', ')}`,
    },
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Order', orderSchema);
module.exports.ORDER_STATUSES = ORDER_STATUSES;
