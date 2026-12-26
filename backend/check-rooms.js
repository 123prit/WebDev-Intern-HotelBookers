import Room from './models/Room.js';
import mongoose from 'mongoose';

mongoose.connect('mongodb://localhost:27017/hotelbooking').then(async () => {
  try {
    const rooms = await Room.find({});
    console.log('📋 Available rooms:');
    rooms.forEach(r => console.log(`ID: ${r._id}, Type: ${r.roomType}, Hotel: ${r.hotel}`));
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}).catch(err => {
  console.error('❌ Database error:', err);
  process.exit(1);
});
