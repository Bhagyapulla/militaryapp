import axios from 'axios';

// Configure axios instance (recommended)
const api = axios.create({
  baseURL: 'http://localhost:8000/api/', // Your Django API base URL
  timeout: 5000, // 5 second timeout
  headers: {
    'Content-Type': 'application/json',
    // Add any auth headers if needed
  }
});

// Add error handling interceptor
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      // Server responded with error status (4xx, 5xx)
      console.error('API Error:', error.response.status, error.response.data);
      return Promise.reject({
        message: error.response.data?.message || 'API request failed',
        status: error.response.status
      });
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network Error:', error.message);
      return Promise.reject({ message: 'Network error - server unavailable' });
    } else {
      // Something else happened
      console.error('Request Error:', error.message);
      return Promise.reject({ message: 'Request failed to be sent' });
    }
  }
);

// Dashboard Endpoints
export const fetchDashboardData = async () => {
  try {
    const response = await api.get('dashboard/');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch dashboard data:', error);
    throw error; // Re-throw to let components handle it
  }
};

// Add to your existing API functions
export const fetchPurchases = async () => {
  const response = await api.get('purchases/');
  return response.data;
};

export const fetchTransfers = async () => {
  const response = await api.get('transfers/');
  return response.data;
};

// ... other existing API functions ...

// Optional: Add a function to refresh CSRF token if using Django's CSRF protection
export const refreshCSRFToken = async () => {
  await api.get('csrf/');
};
