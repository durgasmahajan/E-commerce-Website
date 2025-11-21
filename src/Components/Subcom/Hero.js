import React from "react";
import "./Subcomcss/Hero.css";

const Hero = () => {
  return (
    <div className="banner-container">
      <img
        className="responsive-image"
        src="https://images.meesho.com/images/marketing/1757490578069.webp"
        alt="Home Banner"
      />
      <div className="banner-content">
        <div className="banner-text">
          <p>
            Smart Shopping <br />
            Trusted by Millions
          </p>
        </div>
        <button className="button">Shop Now</button>
      </div>
    </div>
  );
};

export default Hero;
