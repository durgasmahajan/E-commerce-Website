import React from "react";
import "./Subcomcss/Footer.css";

const Footer = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Subscribed!");
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section about">
          <h3>ShopEase</h3>
          <p>
            Your one-stop shop for all things awesome! Quality products, great
            prices.
          </p>
          <div className="social-icons">
            <a href="#" aria-label="Facebook">
              <img
                src="https://cdn-icons-png.flaticon.com/24/733/733547.png"
                alt="Facebook"
              />
            </a>
            <a href="#" aria-label="Twitter">
              <img
                src="https://cdn-icons-png.flaticon.com/24/733/733579.png"
                alt="Twitter"
              />
            </a>
            <a href="#" aria-label="Instagram">
              <img
                src="https://cdn-icons-png.flaticon.com/24/733/733558.png"
                alt="Instagram"
              />
            </a>
          </div>
        </div>

        <div className="footer-section links">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">Shop</a>
            </li>
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
          </ul>
        </div>

        <div className="footer-section customer-service">
          <h4>Customer Service</h4>
          <ul>
            <li>
              <a href="#">Contact Us</a>
            </li>
            <li>
              <a href="#">Returns</a>
            </li>
            <li>
              <a href="#">Shipping</a>
            </li>
            <li>
              <a href="#">FAQs</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 ShopEase. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
