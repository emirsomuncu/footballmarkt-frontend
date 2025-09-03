import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import FootballAnimation from '../components/FootballAnimation';
import Modal from '../components/Modal';
import './Welcome.css';

const Welcome: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'login' | 'register'>('login');

  const handleLoginClick = () => {
    setModalType('login');
    setIsModalOpen(true);
  };

  const handleRegisterClick = () => {
    setModalType('register');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSwitchModalType = (type: 'login' | 'register') => {
    setModalType(type);
  };

  return (
    <div className="welcome-page">
      <Navbar 
        onLoginClick={handleLoginClick}
        onRegisterClick={handleRegisterClick}
      />
      
      <FootballAnimation />
      
      <div className="welcome-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-main">Football Market</span>
            <span className="title-sub">The Center of Football World</span>
          </h1>
          
          <p className="hero-description">
            The largest marketplace for football players, coaches and clubs. 
            Dominate the football market.
          </p>
          
          <div className="hero-features">
            <div className="feature">
              <div className="feature-icon">⚽</div>
              <div className="feature-text">
                <h3>Player Transfers</h3>
                <p>Discover the best players</p>
              </div>
            </div>
            
            <div className="feature">
              <div className="feature-icon">🏆</div>
              <div className="feature-text">
                <h3>Club Management</h3>
                <p>Strengthen your team</p>
              </div>
            </div>
            
            <div className="feature feature-center">
              <div className="feature-icon">📊</div>
              <div className="feature-text">
                <h3>Statistics</h3>
                <p>Detailed analysis</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Modal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        type={modalType}
        onSwitchType={handleSwitchModalType}
      />
    </div>
  );
};

export default Welcome;
