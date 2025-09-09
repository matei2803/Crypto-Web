import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext'; 
import Header from './Header';
import './user.css'; 

const User = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  const handleProfileRedirect = () => {
    navigate('/profile');
  };

  return (
    <>
      <Header />
      <div className="user-container">
        {isAuthenticated ? (
          <div>
            <h1>Welcome back!</h1>
            <button onClick={handleProfileRedirect}>Edit Profile</button>
          </div>
        ) : (
          <div>
            <h1>Welcome to CryptoNow!</h1>
            <button onClick={handleLoginRedirect}>Login to continue</button>
          </div>
        )}
      </div>
    </>
  );
};

export default User;
