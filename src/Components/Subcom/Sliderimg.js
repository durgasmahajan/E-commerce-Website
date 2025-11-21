import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Subcomcss/Sliderimg.css";
const Sliderimg = () => {
  const settings = {
    infinite: true,
    speed: 5000,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    pauseOnHover: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };
  const images = [
    "https://m.media-amazon.com/images/I/3166Nv4VlaL._SR480,440_.jpg",
    "https://m.media-amazon.com/images/I/413DqSNB+PL._SR480,440_.jpg",
    "https://m.media-amazon.com/images/I/41UnFawcfFL._SR480,440_.jpg",

    "https://m.media-amazon.com/images/I/31li4XFlxWL._SR480,440_.jpg",
    "https://m.media-amazon.com/images/I/413l6w1AfML._SR480,440_.jpg",

    "https://m.media-amazon.com/images/I/41oOqyNHzxL._SR480,440_.jpg",
    "https://m.media-amazon.com/images/I/41Es2fD8klL._SR480,440_.jpg",
  ];
  return (
    <>
      <div className="top">Top Deals</div>
      <div className="carousel-container">
        <Slider {...settings}>
          {images.map((src, index) => (
            <div key={index} className="slide-box">
              <img src={src} alt={`Slide ${index + 1}`} />
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
};

export default Sliderimg;
