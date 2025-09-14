import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Recipe World</h3>
            <p>Discover amazing recipes from around the world</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#categories">Categories</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Categories</h4>
            <ul>
              <li><a href="#italian">Italian</a></li>
              <li><a href="#asian">Asian</a></li>
              <li><a href="#mexican">Mexican</a></li>
              <li><a href="#american">American</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Recipe World. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
