import User from './models/User.js';
import mongoose from 'mongoose';

mongoose.connect('mongodb://localhost:27017/hotelbooking').then(async () => {
  try {
    const userData = {
      _id: 'user_3AvH7ryccO4LwqFJvvCXowGXyqu',
      email: 'preetjshah2000@gmail.com',
      username: 'User',
      image: 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y',
      role: 'user'
    };
    
    // Check if user already exists
    const existingUser = await User.findById('user_3AvH7ryccO4LwqFJvvCXowGXyqu');
    if (existingUser) {
      console.log('✅ User already exists:', existingUser);
    } else {
      const user = await User.create(userData);
      console.log('✅ User created successfully:', user);
    }
    
    // Show all users
    const allUsers = await User.find({});
    console.log('\n📋 All users in MongoDB:');
    allUsers.forEach(u => console.log(`ID: ${u._id}, Email: ${u.email}, Role: ${u.role}`));
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}).catch(err => {
  console.error('❌ Database connection error:', err);
  process.exit(1);
});
