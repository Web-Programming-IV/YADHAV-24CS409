/**
 * MongoDB Connection Configuration
 * Experiment 1 - FreshBite Smart Canteen
 */
const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI =
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/freshbite_canteen';

  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (error) {
    console.warn(`MongoDB Connection Warning: ${error.message}`);
    console.warn(
      'Server will continue running in demo mode so you can verify Express <-> React connectivity.'
    );
    return false;
  }
};

module.exports = connectDB;
