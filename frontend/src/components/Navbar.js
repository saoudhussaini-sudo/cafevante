import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const handleLogout = () => {
    logout();
    showToast("Logged out successfully");
    navigate('/');
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{ padding: scrolled ? '15px 50px' : '20px 50px' }}>
      <Link to="/" className="logo" style={{ textDecoration: 'none' }}>Café Vanté</Link>
      <nav>
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
        <Link to="/coffee" className={location.pathname === '/coffee' ? 'active' : ''}>Coffees</Link>
        <Link to="/cookies" className={location.pathname === '/cookies' ? 'active' : ''}>Cookies</Link>
        <Link to="/hampers" className={location.pathname === '/hampers' ? 'active' : ''}>Hampers</Link>
        <Link to="/cart" className={location.pathname === '/cart' ? 'active' : ''}>Cart</Link>
        
        {user ? (
          <button onClick={handleLogout} className="btn-nav" style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '16px' }}>Logout</button>
        ) : (
          <Link to="/login" className="btn-nav">Login</Link>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
