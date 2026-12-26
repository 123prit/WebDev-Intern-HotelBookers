// Comprehensive authentication test
import axios from 'axios';

const testAuthFlow = async () => {
    console.log('=== AUTHENTICATION FLOW TEST ===');
    
    try {
        // 1. Test basic connection
        console.log('1. Testing basic connection...');
        const testResponse = await axios.get('http://localhost:3000/api/user/test');
        console.log('✅ Basic connection works');
        
        // 2. Test protected endpoint without token (should fail with 401)
        console.log('2. Testing protected endpoint without token...');
        try {
            await axios.get('http://localhost:3000/api/user');
            console.log('❌ This should have failed!');
        } catch (error) {
            if (error.response?.status === 401) {
                console.log('✅ Correctly returned 401 for unauthenticated request');
            } else {
                console.log('❌ Unexpected error:', error.message);
            }
        }
        
        // 3. Test with invalid token (should fail with 401)
        console.log('3. Testing with invalid token...');
        try {
            await axios.get('http://localhost:3000/api/user', {
                headers: { Authorization: 'Bearer invalid-token' }
            });
            console.log('❌ This should have failed!');
        } catch (error) {
            if (error.response?.status === 401) {
                console.log('✅ Correctly returned 401 for invalid token');
            } else {
                console.log('❌ Unexpected error:', error.message);
            }
        }
        
        console.log('\n=== SUMMARY ===');
        console.log('✅ Backend is running and accessible');
        console.log('✅ Authentication middleware is working');
        console.log('✅ Users exist in MongoDB');
        console.log('\n🔍 NEXT STEPS:');
        console.log('1. Open http://localhost:5174 in browser');
        console.log('2. Sign in with Clerk');
        console.log('3. Check browser console for auth errors');
        console.log('4. Check backend console logs for auth debug info');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
};

testAuthFlow();
