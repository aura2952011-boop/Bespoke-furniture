import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand-col">
          <Link to="/" className="footer-logo">
            Bespoke Furniture
          </Link>
          <p className="footer-desc">
            Bespoke furniture crafted at the intersection of cinematic design, ergonomic precision, and heirloom longevity. Designed for modern luxury.
          </p>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-title">Navigation</h4>
          <ul className="footer-links-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/collections">Collections</Link></li>
            <li><Link to="/customizer">Customizer</Link></li>
            <li><Link to="/philosophy">Our Philosophy</Link></li>
            <li><Link to="/consultation">Consultation</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-title">Collections</h4>
          <ul className="footer-links-list">
            <li><Link to="/collections">The Seating</Link></li>
            <li><Link to="/collections">The Lighting</Link></li>
            <li><Link to="/collections">The Tables</Link></li>
            <li><Link to="/collections">The Casegoods</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-title">Consultation</h4>
          <p className="footer-info">
            Mon - Fri: 9:00 AM - 6:00 PM EST<br />
            custom@bespokefurniture.com<br />
            +1 (800) 555-BESPOKE
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          &copy; {currentYear} Bespoke Furniture Design. All rights reserved. Built with passion & elegance.
        </p>
        <div className="footer-credit">
          Designed for Luxury Tech Spaces
        </div>
      </div>
    </footer>
  );
};

export default Footer;
