const Food = require('../models/Food');

const getAllFoods = async (_req, res, next) => {
  try {
    const foods = await Food.find().sort({ createdAt: 1 });
    res.status(200).json({ success: true, count: foods.length, data: foods });
  } catch (err) {
    next(err);
  }
};

const createFood = async (req, res, next) => {
  try {
    const food = await Food.create({
      foodName: req.body.foodName,
      category: req.body.category,
      description: req.body.description,
      price: Number(req.body.price),
      image: req.body.image || '/images/idli.png',
      availability: req.body.availability !== undefined ? Boolean(req.body.availability) : true,
    });
    res.status(201).json({ success: true, data: food });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllFoods, createFood };
