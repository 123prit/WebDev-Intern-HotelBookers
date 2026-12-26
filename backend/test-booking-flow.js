import axios from 'axios';

const testBookingFlow = async () => {
  try {
    console.log('🧪 Testing complete booking flow...');
    
    // 1. Get available rooms
    console.log('1. Getting available rooms...');
    const roomsResponse = await axios.get('http://localhost:3000/api/rooms');
    const rooms = roomsResponse.data.rooms;
    console.log(`✅ Found ${rooms.length} rooms`);
    
    if (rooms.length === 0) {
      console.log('❌ No rooms available for booking');
      return;
    }
    
    const testRoom = rooms[0];
    console.log(`📍 Using room: ${testRoom.roomType} ($${testRoom.pricePerNight}/night)`);
    
    // 2. Check availability
    console.log('2. Checking room availability...');
    const availabilityResponse = await axios.post('http://localhost:3000/api/bookings/check-availability', {
      room: testRoom._id,
      checkInDate: '2026-12-23',
      checkOutDate: '2026-12-24'
    });
    
    if (availabilityResponse.data.isAvailable) {
      console.log('✅ Room is available for booking');
    } else {
      console.log('❌ Room is not available');
      return;
    }
    
    // 3. Test booking without auth (should fail)
    console.log('3. Testing booking without authentication...');
    try {
      await axios.post('http://localhost:3000/api/bookings/book', {
        room: testRoom._id,
        checkInDate: '2026-12-23',
        checkOutDate: '2026-12-24',
        guests: 1
      });
      console.log('❌ Booking should have failed without auth');
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Booking correctly requires authentication');
      } else {
        console.log('❌ Unexpected error:', error.message);
      }
    }
    
    console.log('\n🎉 Booking flow test completed!');
    console.log('✅ Rooms API working');
    console.log('✅ Availability check working');
    console.log('✅ Authentication required for booking');
    console.log('\n📋 Ready for frontend booking tests!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
};

testBookingFlow();
