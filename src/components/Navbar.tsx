import React, { useState } from 'react';
import './Navbar.css';

interface NavbarProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onLoginClick, onRegisterClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <div className="logo-icon">⚽</div>
          <span className="logo-text">Football Market</span>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          <a href="#home" className="navbar-link">Home</a>
          <a href="#about" className="navbar-link">About</a>
          <a href="#services" className="navbar-link">Services</a>
          <a href="#contact" className="navbar-link">Contact</a>
        </div>

        {/* Auth Buttons */}
        <div className="navbar-auth">
          <button className="auth-btn login-btn" onClick={onLoginClick}>
            Login
          </button>
          <button className="auth-btn register-btn" onClick={onRegisterClick}>
            Register
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
        <a href="#home" className="mobile-link">Home</a>
        <a href="#about" className="mobile-link">About</a>
        <a href="#services" className="mobile-link">Services</a>
        <a href="#contact" className="mobile-link">Contact</a>
        <div className="mobile-auth">
          <button className="mobile-auth-btn login-btn" onClick={onLoginClick}>
            Login
          </button>
          <button className="mobile-auth-btn register-btn" onClick={onRegisterClick}>
            Register
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
