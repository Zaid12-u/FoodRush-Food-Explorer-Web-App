import axios from 'axios';

const API_URL = 'http://localhost:3000/api/auth'; // Update this based on your server mounting

// User Logout
export const logoutUser = async () => {
  try {
    // Changed from POST to GET to match your backend
    const response = await axios.get(`${API_URL}/user/logout`, {
      withCredentials: true
    });
    
    // Clear any local storage tokens
    localStorage.removeItem('userToken');
    localStorage.removeItem('userId');
    
    return response.data;
  } catch (error) {
    console.error('Logout error:', error);
    console.error('Tried URL:', `${API_URL}/user/logout`);
    throw error;
  }
};