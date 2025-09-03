// API Configuration
export const API_CONFIG = {
  BASE_URL: '', // Empty for proxy
  ENDPOINTS: {
    REGISTER: '/api/v1/auth/register',
    LOGIN: '/api/v1/auth/login'
  }
};

// Alternative configurations to try
export const ALTERNATIVE_CONFIGS = [
  { BASE_URL: '', ENDPOINTS: { REGISTER: '/api/v1/auth/register' } },
  { BASE_URL: '', ENDPOINTS: { REGISTER: '/register' } },
  { BASE_URL: '', ENDPOINTS: { REGISTER: '/auth/register' } },
  { BASE_URL: '', ENDPOINTS: { REGISTER: '/api/auth/register' } }
];

// Test different endpoints
export const testEndpoints = async () => {
  const endpoints = [
    '/api/v1/auth/register',
    '/register', 
    '/auth/register',
    '/api/auth/register'
  ];
  
  for (const endpoint of endpoints) {
    try {
      console.log(`Testing endpoint: ${endpoint}`);
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Test', email: 'test@test.com', password: '123456' })
      });
      console.log(`${endpoint} - Status: ${response.status}`);
    } catch (error) {
      console.log(`${endpoint} - Error: ${error}`);
    }
  }
};

// Debug function to test API connection
export const testApiConnection = async () => {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/v1/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        password: 'test123'
      })
    });
    
    console.log('API Test Response Status:', response.status);
    console.log('API Test Response Headers:', response.headers);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log('API Test Error Response:', errorText);
    }
    
    return response;
  } catch (error) {
    console.error('API Test Connection Error:', error);
    throw error;
  }
};

// Helper function to get full API URL
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};
