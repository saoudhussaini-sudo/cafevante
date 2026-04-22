import React from 'react';

const Footer = () => {
  return (
    <footer className="premium-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>Café Vanté</h3>
          <p>Crafted with passion, served with elegance. Experience the finest, luxury coffee that redefines taste and comfort.</p>
          <div className="social-icons">
            <a href="#">FB</a>
            <a href="#">IG</a>
            <a href="#">TW</a>
          </div>
        </div>
        
        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/coffee">Coffees</a></li>
            <li><a href="/cookies">Cookies</a></li>
            <li><a href="/hampers">Hampers</a></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Refund Policy</a></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:cafevante@gmail.com">cafevante@gmail.com</a></li>
            <li><a href="tel:+919704924325">+91 9704924325</a></li>
            <li><a href="#">Location: Hyderabad</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2026 Café Vanté. All Rights Reserved. Owned by Syed.</p>
      </div>
    </footer>
  );
};

export default Footer;
