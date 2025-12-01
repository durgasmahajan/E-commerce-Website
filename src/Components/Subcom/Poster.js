import React from "react";
import "./Subcomcss/Poster.css";

// const smallImages = [
//   {
//     src: "https://images.meesho.com/images/marketing/1744722796811.webp",
//     alt: "Sale Offer Banner 1",
//   },
//   {
//     src: "https://images.meesho.com/images/marketing/1744635113661.webp",
//     alt: "Sale Offer Banner 2",
//   },
//   {
//     src: "https://images.meesho.com/images/marketing/1744635139351.webp",
//     alt: "Sale Offer Banner 3",
//   },
//   {
//     src: "https://images.meesho.com/images/marketing/1744635189897.webp",
//     alt: "Sale Offer Banner 4",
//   },
// ];

const Poster = () => {
  return (
    <div className="poster">
      <img
        className="main-poster"
        src="https://images.meesho.com/images/marketing/1744698265981.webp"
        alt="Main Promotional Banner"
        loading="lazy"
      />
      {/* 
      <div className="small-images">
        {smallImages.map((img, index) => (
          <img key={index} src={img.src} alt={img.alt} loading="lazy" />
        ))}
      </div> */}
    </div>
  );
};

export default Poster;
