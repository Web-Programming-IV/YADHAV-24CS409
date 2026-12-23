/**
 * Food Controller - CRUD Operations
 * Routes: /api/foods
 */
const mongoose = require('mongoose');
const Food = require('../models/Food');

// GET /api/foods - Retrieve all food items (supports optional ?category= and ?search=)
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
    res.status(200).json({
      success: true,
      count: foods.length,
      data: foods,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/foods/:id - Retrieve a single food item by ID
const getFoodById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid food ID: ${req.params.id}`,
      });
    }

    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found.',
      });
    }

    res.status(200).json({
      success: true,
      data: food,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/foods - Add a new food item
const createFood = async (req, res, next) => {
  try {
    const { foodName, category, description, price, image, availability } = req.body;

    if (!foodName || !category || !description || price === undefined) {
      return res.status(400).json({
        success: false,
        message: 'foodName, category, description, and price are required.',
      });
    }

    const food = await Food.create({
      foodName,
      category,
      description,
      price: Number(price),
      image: image || '/images/idli.png',
      availability: availability !== undefined ? Boolean(availability) : true,
    });

    res.status(201).json({
      success: true,
      message: 'Food item created successfully.',
      data: food,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/foods/:id - Update food item information
const updateFood = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid food ID: ${req.params.id}`,
      });
    }

    const allowedFields = [
      'foodName',
      'category',
      'description',
      'price',
      'image',
      'availability',
    ];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = field === 'price' ? Number(req.body[field]) : req.body[field];
      }
    }

    const food = await Food.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Food item updated successfully.',
      data: food,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/foods/:id - Delete a food item
const deleteFood = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: `Invalid food ID: ${req.params.id}`,
      });
    }

    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Food item deleted successfully.',
      data: { id: food._id, foodName: food.foodName },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
};
