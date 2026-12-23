/**
 * Admin Seed Script (reads credentials from environment variables)
 * Usage: set ADMIN_EMAIL & ADMIN_PASSWORD in .env, then run `npm run seed:admin`
 */
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const fullName = process.env.ADMIN_NAME || 'Canteen Admin';

  if (!email || !password || password.length < 8) {
    console.error(
      'Please set ADMIN_EMAIL and ADMIN_PASSWORD (min 8 chars) in your .env file before running seed:admin.'
    );
    process.exit(1);
  }

  await connectDB();

  try {
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      console.log(`Admin account already exists for ${email}.`);
    } else {
      await User.create({ fullName, email, password, role: 'Admin' });
      console.log(`Admin account created successfully for ${email}.`);
    }
  } catch (error) {
    console.error('Seed Admin Error:', error.message);
  } finally {
    await mongoose.connection.close();
  }
};

seedAdmin();
