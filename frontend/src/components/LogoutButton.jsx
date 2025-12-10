import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../services/userApi';
import { logoutFoodPartner } from '../services/foodPartnerApi';
import '../styles/logout-button.css';

const LogoutButton = ({ userType = 'user' }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      if (userType === 'user') {
        await logoutUser();
      } else if (userType === 'foodPartner') {
        await logoutFoodPartner();
      }
      
      // Navigate to welcome page after successful logout
      navigate('/');
      
      // Optional: Show success message
      alert('Logged out successfully!');
      
    } catch (error) {
      console.error('Logout failed:', error);
      alert('Logout failed. Please try again.');
    }
  };

  return (
    <button className="logout-button" onClick={handleLogout}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
      Logout
    </button>
  );
};

export default LogoutButton;