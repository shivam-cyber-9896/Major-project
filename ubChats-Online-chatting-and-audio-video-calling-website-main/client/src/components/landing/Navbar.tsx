import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <div className="navbar-logo-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div className="navbar-logo-text">
              <span className="navbar-logo-title">Stream</span>
              <span className="navbar-logo-subtitle">Chat</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="navbar-links">
            <a href="#features" className="navbar-link">Features</a>
            <a href="#preview" className="navbar-link">Preview</a>
            <a href="#how-it-works" className="navbar-link">How It Works</a>
            <a href="#about" className="navbar-link">About</a>
            <a href="#faq" className="navbar-link">FAQ</a>
          </div>

          {/* Right Side Actions */}
          <div className="navbar-actions">
            <Link to="/login" className="navbar-btn-login">Log in</Link>
            <Link to="/register" className="navbar-btn-signup">Get Started</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
