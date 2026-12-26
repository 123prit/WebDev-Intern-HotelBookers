import axios from 'axios';

// Test basic connectivity
const testConnection = async () => {
    try {
        console.log('Testing backend connection...');
        
        // Test without authentication
        const response = await axios.get('http://localhost:3000/api/user/test');
        console.log('Test endpoint response:', response.data);
        
    } catch (error) {
        console.error('Connection test failed:', error.message);
        console.error('Full error:', error);
    }
};

testConnection();
