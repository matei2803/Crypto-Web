import React from 'react';
import './footer.css'; 
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    return (
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section about">
            <h3>CryptoNow</h3>
            <p>Explore the world of cryptocurrencies with CryptoNow, your portal for news, analysis, and market data.</p>
          </div>
          <div className="footer-section links">
            <h3>Useful Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section social">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} CryptoNow.com | Designed by Matei S.
        </div>
      </footer>
    );
  }
  
  export default Footer;
