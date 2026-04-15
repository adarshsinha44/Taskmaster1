const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');

    // Delete existing demo user if any
    await User.deleteOne({ email: 'user@taskmaster.com' });

    // Create demo user
    const demoUser = new User({
      username: 'Demo User',
      email: 'user@taskmaster.com',
      password: '1234'
    });

    await demoUser.save();
    console.log('Demo user created successfully');
    console.log('Email: user@taskmaster.com');
    console.log('Password: 1234');

    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
}

seedDatabase();
