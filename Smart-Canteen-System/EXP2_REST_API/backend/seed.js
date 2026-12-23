/**
 * Sample Food Seeder Script
 * Inserts the 8 standard FreshBite Smart Canteen menu items into MongoDB.
 * Usage: npm run seed
 */
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Food = require('./models/Food');

dotenv.config();

const sampleFoods = [
  {
    foodName: 'Idli',
    category: 'Breakfast',
    description: 'Three soft steamed rice cakes served with hot sambar and fresh coconut chutney.',
    price: 30,
    image: '/images/idli.png',
    availability: true,
  },
  {
    foodName: 'Dosa',
    category: 'Breakfast',
    description: 'Golden crispy South Indian dosa served with potato masala, sambar, and two chutneys.',
    price: 50,
    image: '/images/dosa.png',
    availability: true,
  },
  {
    foodName: 'Poori',
    category: 'Breakfast',
    description: 'Fluffy puffed whole-wheat poori paired with mild spiced yellow potato masala.',
    price: 45,
    image: '/images/poori.png',
    availability: true,
  },
  {
    foodName: 'Meals',
    category: 'Lunch',
    description: 'Complete South Indian thali with rice, sambar, rasam, poriyal, kootu, curd, and papad.',
    price: 80,
    image: '/images/meals.png',
    availability: true,
  },
  {
    foodName: 'Fried Rice',
    category: 'Dinner',
    description: 'Aromatic wok-tossed vegetable fried rice garnished with fresh spring onions.',
    price: 90,
    image: '/images/fried-rice.png',
    availability: true,
  },
  {
    foodName: 'Chicken Biryani',
    category: 'Lunch',
    description: 'Fragrant saffron basmati rice layered with spiced tender chicken and served with raita.',
    price: 120,
    image: '/images/chicken-biryani.png',
    availability: true,
  },
  {
    foodName: 'Parotta',
    category: 'Dinner',
    description: 'Two flaky, layered South Indian parottas served with rich spicy vegetable salna.',
    price: 40,
    image: '/images/parotta.png',
    availability: true,
  },
  {
    foodName: 'Veg Noodles',
    category: 'Snacks',
    description: 'Steaming Hakka noodles stir-fried with crunchy bell peppers, carrots, and cabbage.',
    price: 70,
    image: '/images/veg-noodles.png',
    availability: true,
  },
];

const seedFoods = async () => {
  await connectDB();

  try {
    let inserted = 0;
    for (const item of sampleFoods) {
      const exists = await Food.findOne({ foodName: item.foodName });
      if (!exists) {
        await Food.create(item);
        inserted += 1;
      }
    }
    console.log(`Seed complete: ${inserted} new food item(s) added. Total catalog items: ${sampleFoods.length}.`);
  } catch (error) {
    console.error('Seed Error:', error.message);
  } finally {
    await mongoose.connection.close();
  }
};

seedFoods();
