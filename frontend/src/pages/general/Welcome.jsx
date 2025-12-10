import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import "../../styles/welcome.css";

const Welcome = () => {
  const navigate = useNavigate();
  const pizzaRef = useRef(null);

  useEffect(() => {
    // 3D Pizza rotation animation
    let rotationY = 0;
    let rotationX = 0;
    
    const animate = () => {
      rotationY += 0.5;
      rotationX = Math.sin(rotationY * 0.01) * 10;
      
      if (pizzaRef.current) {
        pizzaRef.current.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
      }
      
      requestAnimationFrame(animate);
    };
    
    animate();
  }, []);

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <div className="welcome-header">
          <h1 className="welcome-title">
            Welcome to <span className="brand-name">FoodRush</span>
          </h1>
          <p className="welcome-subtitle">Your journey to delicious food starts here</p>
        </div>

        {/* 3D Pizza Element */}
        <div className="pizza-container">
          <div ref={pizzaRef} className="pizza-3d">
            <div className="pizza-slice"></div>
            <div className="pizza-slice"></div>
            <div className="pizza-slice"></div>
            <div className="pizza-slice"></div>
            <div className="pizza-slice"></div>
            <div className="pizza-slice"></div>
            <div className="pizza-slice"></div>
            <div className="pizza-slice"></div>
          </div>
        </div>

        <div className="welcome-options">
          <div className="option-card" onClick={() => navigate('/user/register')}>
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <h2>Join as User</h2>
            <p>Order your favorite meals from top restaurants</p>
            <div className="card-arrow">→</div>
          </div>

          <div className="option-card" onClick={() => navigate('/foodPartner/register')}>
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <h2>Join as Partner</h2>
            <p>Grow your business with our platform</p>
            <div className="card-arrow">→</div>
          </div>
        </div>

        <div className="welcome-footer">
          <p>Already have an account? 
            <span onClick={() => navigate('/user/login')} className="login-link"> Login as User</span> or 
            <span onClick={() => navigate('/foodPartner/login')} className="login-link"> Login as Partner</span>
          </p>
        </div>
      </div>

      {/* Animated background elements */}
      <div className="bg-animation">
        <div className="floating-food food-1">🍕</div>
        <div className="floating-food food-2">🍔</div>
        <div className="floating-food food-3">🍟</div>
        <div className="floating-food food-4">🌮</div>
        <div className="floating-food food-5">🍜</div>
      </div>
    </div>
  );
};

export default Welcome;