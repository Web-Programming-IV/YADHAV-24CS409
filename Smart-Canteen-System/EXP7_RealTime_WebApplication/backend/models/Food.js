const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  foodName: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Breakfast', 'Lunch', 'Dinner', 'Snacks'] },
  description: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 1 },
  image: { type: String, default: '/images/idli.png' },
  availability: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Food', foodSchema);
