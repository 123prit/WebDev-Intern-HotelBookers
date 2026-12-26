import User from './models/User.js';
import mongoose from 'mongoose';

mongoose.connect('mongodb://localhost:27017/hotelbooking').then(async () => {
  try {
    console.log('🎭 Role Management System');
    console.log('========================');
    
    const users = await User.find({});
    console.log(`\n📋 Found ${users.length} users:`);
    
    users.forEach((user, index) => {
      console.log(`${index + 1}. ${user.email} - Role: ${user.role}`);
    });
    
    console.log('\n🎯 Role Options:');
    console.log('• user - Can book rooms');
    console.log('• hotelOwner - Can manage hotels');  
    console.log('• admin - Full system access');
    
    console.log('\n💡 To change roles, you can:');
    console.log('1. Use Clerk Dashboard to update user metadata');
    console.log('2. Update role directly in MongoDB');
    console.log('3. Create role management endpoints');
    
    // Show current role capabilities
    console.log('\n🔐 Current Role Capabilities:');
    
    const currentUser = await User.findById('user_3AvH7ryccO4LwqFJvvCXowGXyqu');
    
    switch(currentUser.role) {
      case 'admin':
        console.log('✅ Can access admin dashboard');
        console.log('✅ Can manage all users');
        console.log('✅ Can manage all hotels');
        console.log('✅ Can view all bookings');
        break;
      case 'hotelOwner':
        console.log('✅ Can create/manage hotels');
        console.log('✅ Can create/manage rooms');
        console.log('✅ Can view hotel bookings');
        console.log('❌ Cannot access admin dashboard');
        break;
      case 'user':
        console.log('✅ Can book rooms');
        console.log('✅ Can view own bookings');
        console.log('❌ Cannot manage hotels');
        console.log('❌ Cannot access admin features');
        break;
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}).catch(err => {
  console.error('❌ Database error:', err);
  process.exit(1);
});
