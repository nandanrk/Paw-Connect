import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    // Check login status on mount and when storage changes
    const checkLoginStatus = () => {
      setIsLoggedIn(!!localStorage.getItem('token'));
    };

    // Check immediately
    checkLoginStatus();

    // Listen for storage changes (when user logs in/out)
    window.addEventListener('storage', checkLoginStatus);
    
    // Also listen for custom event we'll dispatch on login
    window.addEventListener('loginStatusChanged', checkLoginStatus);

    return () => {
      window.removeEventListener('storage', checkLoginStatus);
      window.removeEventListener('loginStatusChanged', checkLoginStatus);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Dispatch custom event to notify navbar of login status change
    window.dispatchEvent(new Event('loginStatusChanged'));
    
    window.location.href = '/';
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          Paw-Connect
        </Link>

        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/pet-listing">Pet Listing</Link></li>
          <li><Link to="/contact-us">Contact Us</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/dashboard">Dashboard</Link></li>
          {isLoggedIn ? (
            <li>
              <button onClick={handleLogout} className="btn btn-primary">
                Logout
              </button>
            </li>
          ) : (
            <li>
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
