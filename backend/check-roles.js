import User from './models/User.js';
import mongoose from 'mongoose';

mongoose.connect('mongodb://localhost:27017/hotelbooking').then(async () => {
  try {
    const users = await User.find({});
    console.log('📋 Current users in MongoDB:');
    users.forEach(user => {
      console.log(`  📍 ID: ${user._id}`);
      console.log(`  📧 Email: ${user.email}`);
      console.log(`  👤 Role: ${user.role}`);
      console.log(`  📅 Created: ${user.createdAt}`);
      console.log('---');
    });
    
    console.log('\n🎯 Role Summary:');
    const roles = [...new Set(users.map(u => u.role))];
    console.log('Available roles:', roles);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}).catch(err => {
  console.error('❌ Database error:', err);
  process.exit(1);
});
