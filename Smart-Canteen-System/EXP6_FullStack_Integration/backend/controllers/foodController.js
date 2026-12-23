const mongoose = require('mongoose');
const Food = require('../models/Food');

const getAllFoods = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }
    if (req.query.search) {
      filter.foodName = { $regex: req.query.search.trim(), $options: 'i' };
    }
    const foods = await Food.find(filter).sort({ createdAt: 1 });
    res.status(200).json({ success: true, count: foods.length, data: foods });
  } catch (error) {
    next(error);
  }
};

const getFoodById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid food ID.' });
    }
    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found.' });
    }
    res.status(200).json({ success: true, data: food });
  } catch (error) {
    next(error);
  }
};

const createFood = async (req, res, next) => {
  try {
    const { foodName, category, description, price, image, availability } = req.body;
    const food = await Food.create({
      foodName,
      category,
      description,
      price: Number(price),
      image: image || '/images/idli.png',
      availability: availability !== undefined ? Boolean(availability) : true,
    });
    res.status(201).json({ success: true, message: 'Food item added.', data: food });
  } catch (error) {
    next(error);
  }
};

const updateFood = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid food ID.' });
    }
    const allowed = ['foodName', 'category', 'description', 'price', 'image', 'availability'];
    const updates = {};
    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        updates[key] = key === 'price' ? Number(req.body[key]) : req.body[key];
      }
    }
    const food = await Food.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found.' });
    }
    res.status(200).json({ success: true, message: 'Food item updated.', data: food });
  } catch (error) {
    next(error);
  }
};

const deleteFood = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid food ID.' });
    }
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found.' });
    }
    res.status(200).json({ success: true, message: 'Food item deleted.', data: { id: food._id } });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllFoods, getFoodById, createFood, updateFood, deleteFood };
