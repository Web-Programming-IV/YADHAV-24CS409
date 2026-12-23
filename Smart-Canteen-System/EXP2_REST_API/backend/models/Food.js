/**
 * Food Mongoose Model
 * Stores canteen menu items for FreshBite Smart Canteen.
 */
const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  foodName: {
    type: String,
    required: [true, 'Food name is required'],
    trim: true,
    minlength: [2, 'Food name must be at least 2 characters long'],
    maxlength: [80, 'Food name cannot exceed 80 characters'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: {
      values: ['Breakfast', 'Lunch', 'Dinner', 'Snacks'],
      message: 'Category must be Breakfast, Lunch, Dinner, or Snacks',
    },
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [300, 'Description cannot exceed 300 characters'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [1, 'Price must be at least ₹1'],
  },
  image: {
    type: String,
    default: '/images/idli.png',
    trim: true,
  },
  availability: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Food', foodSchema);
