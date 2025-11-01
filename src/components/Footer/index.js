
import React from 'react';
import './index.css';
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="newsletter-section">
          <h3>BE THE FIRST TO KNOW</h3>
          <p>Sign up for updates from mettä muse.</p>
          <div className="email-form">
            <input type="email" placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>
        <div className="contact-section">
          <h3>CONTACT US</h3>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>
          <h3>CURRENCY</h3>
          <div className="currency-selector">
            <img src="https://example.com/us-flag.png" alt="US Flag" />
            <span>+ USD</span>
          </div>
          <p className="currency-note">Transactions will be completed in Euros and a currency reference is available on hover.</p>
        </div>
      </div>
      <div className="footer-middle">
        <div className="links-section">
          <h3>mettā muse</h3>
          <ul>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Boutiques</li>
            <li>Contact Us</li>
            <li>EU Compliances Docs</li>
          </ul>
        </div>
        <div className="links-section">
          <h3>QUICK LINKS</h3>
          <ul>
            <li>Orders & Shipping</li>
            <li>Join/Login as a Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
        <div className="follow-section">
          <h3>FOLLOW US</h3>
          <div className="social-icons">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
          <h3>mettā muse ACCEPTS</h3>
          <div className="payment-icons">
            <img src="https://example.com/gpay.png" alt="G Pay" />
            <img src="https://example.com/paypal.png" alt="PayPal" />
            <img src="https://example.com/amex.png" alt="Amex" />
            <img src="https://example.com/applepay.png" alt="Apple Pay" />
            <img src="https://example.com/pay.png" alt="Pay" />
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Copyright © 2023 mettamuse. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;