import User from './models/User.js';
import mongoose from 'mongoose';

mongoose.connect('mongodb://localhost:27017/hotelbooking').then(async () => {
  try {
    console.log('🔧 Setting up role management system...');
    
    // Current user
    const currentUser = await User.findById('user_3AvH7ryccO4LwqFJvvCXowGXyqu');
    
    if (currentUser) {
      console.log('📋 Current user found:');
      console.log(`  📧 Email: ${currentUser.email}`);
      console.log(`  👤 Current Role: ${currentUser.role}`);
      
      // Create different role scenarios for testing
      console.log('\n🎭 Available Role Options:');
      console.log('1. user - Can book rooms');
      console.log('2. hotelOwner - Can manage hotels and rooms');
      console.log('3. admin - Can manage everything');
      
      // For now, let's make this user an admin to test the full system
      currentUser.role = 'admin';
      await currentUser.save();
      
      console.log('\n✅ Role updated to: admin');
      console.log('🎯 Now you can test admin functionality!');
      
    } else {
      console.log('❌ User not found');
    }
    
    // Show role distribution
    const users = await User.find({});
    console.log('\n📊 Role Distribution:');
    const roleCount = {};
    users.forEach(user => {
      roleCount[user.role] = (roleCount[user.role] || 0) + 1;
    });
    
    Object.entries(roleCount).forEach(([role, count]) => {
      console.log(`  👤 ${role}: ${count} users`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}).catch(err => {
  console.error('❌ Database error:', err);
  process.exit(1);
});
