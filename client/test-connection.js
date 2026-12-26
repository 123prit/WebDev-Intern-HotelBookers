// Test frontend connection to backend
import axios from 'axios';

const testFrontendConnection = async () => {
    try {
        console.log('Testing frontend connection to backend...');
        
        // Test the test endpoint
        const response = await axios.get('http://localhost:3000/api/user/test');
        console.log('✅ Backend connection successful:', response.data);
        
        // Test with authentication (this might fail)
        try {
            const authResponse = await axios.get('http://localhost:3000/api/user');
            console.log('✅ Auth endpoint working:', authResponse.data);
        } catch (authError) {
            console.log('❌ Auth endpoint failed (expected):', authError.message);
        }
        
    } catch (error) {
        console.error('❌ Backend connection failed:', error.message);
        console.error('Full error:', error);
    }
};

testFrontendConnection();
