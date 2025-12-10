import axios from 'axios';

const API_URL = 'http://localhost:3000/api/auth'; // Update this based on your server mounting

// Food Partner Logout
export const logoutFoodPartner = async () => {
  try {
    // Changed from POST to GET to match your backend
    const response = await axios.get(`${API_URL}/foodPartner/logout`, {
      withCredentials: true
    });
    
    // Clear any local storage tokens
    localStorage.removeItem('foodPartnerToken');
    localStorage.removeItem('foodPartnerId');
    
    return response.data;
  } catch (error) {
    console.error('Logout error:', error);
    console.error('Tried URL:', `${API_URL}/foodPartner/logout`);
    throw error;
  }
};