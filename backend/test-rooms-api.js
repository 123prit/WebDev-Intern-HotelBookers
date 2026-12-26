import axios from 'axios';

const testRoomsAPI = async () => {
  try {
    console.log('🧪 Testing rooms API...');
    const response = await axios.get('http://localhost:3000/api/rooms');
    
    console.log('✅ Rooms API working:');
    response.data.rooms.forEach(room => {
      console.log(`  📍 ${room.roomType} - $${room.pricePerNight}/night - Available: ${room.isAvailable}`);
    });
    
    console.log('\n🎯 Ready for booking tests!');
    process.exit(0);
  } catch (err) {
    console.error('❌ API error:', err.message);
    process.exit(1);
  }
};

testRoomsAPI();
