import axios from 'axios';

const testBooking = async () => {
    try {
        console.log('🧪 Testing booking endpoints...');
        
        // Test check availability
        console.log('1. Testing check availability...');
        const availabilityResponse = await axios.post('http://localhost:3000/api/bookings/check-availability', {
            room: 'test123',
            checkInDate: '2026-12-23',
            checkOutDate: '2026-12-24'
        });
        console.log('✅ Check availability works:', availabilityResponse.data);
        
        // Test booking endpoint (should fail with auth)
        console.log('2. Testing booking endpoint without auth...');
        try {
            const bookingResponse = await axios.post('http://localhost:3000/api/bookings/book', {
                room: 'test123',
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
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
};

testBooking();
